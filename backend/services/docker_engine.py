import docker
import requests
import io
import tarfile
client = docker.from_env()
container_settings = {
    "maxTimeSeconds" : 5,
    "maxMemoryMB" : "128m",
}



def run_container(body, lang):
    """
    spinup docker container with code.lang containing body
    capture and return stdout
    """
    file_bytes = body.encode("utf-8")
    tar_stream = io.BytesIO()
    with tarfile.open(fileobj=tar_stream, mode="w") as tar:
        info = tarfile.TarInfo(name="solution.py")
        info.size = len(file_bytes)
        tar.addfile(info, io.BytesIO(file_bytes))
    tar_stream.seek(0)

    if lang == "python":
        container = client.containers.create(                                                                                                                                                       
            image="lc_clone_python",
            command="python3 /tmp/solution.py",                                                                                                                                                                
            nano_cpus=500_000_000,    # 0.5 CPU                                                                                                                                                     
            mem_limit="128m",
            memswap_limit="128m",
            pids_limit=64,
            network_mode="none",
            cap_drop=["ALL"],
            # security_opt=["no-new-privileges"],
        )
        timed_out = False
        try:
            container.put_archive("/tmp", tar_stream)
            container.start()
            container.wait(timeout=container_settings["maxTimeSeconds"])
        except (requests.exceptions.ConnectionError, requests.exceptions.ReadTimeout):
            timed_out = True
            container.kill()
        finally:
            stdout = container.logs(stdout=True, stderr=False)
            container.remove(force=True)

        if timed_out:
            return b'{"error": "Time Limit Exceeded"}'
        return stdout

