import os
import platform
import psutil


def get_system_info():
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage("/")

    return {
        "hostname": platform.node(),
        "platform": platform.platform(),
        "cpu_percent": psutil.cpu_percent(interval=0.5),
        "cpu_cores": psutil.cpu_count(),
        "memory": {
            "total": memory.total,
            "used": memory.used,
            "percent": memory.percent,
        },
        "disk": {
            "total": disk.total,
            "used": disk.used,
            "percent": disk.percent,
        },
        "temperature": get_temperature(),
    }


def get_temperature():
    thermal_file = "/sys/class/thermal/thermal_zone0/temp"

    try:
        with open(thermal_file, "r") as file:
            temperature = int(file.read().strip()) / 1000

        return temperature

    except (OSError, ValueError):
        return None
