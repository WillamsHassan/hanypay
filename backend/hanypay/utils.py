import random
import time


def generate_verification_token():
    return str(int(time.time()))
# + str(random.randint(1000, 9999))