import random
import string


class Codec:
    def __init__(self):
        self.long_to_short = {}
        self.short_to_long = {}
        self.alphabet = string.ascii_letters + string.digits

    def encode(self, longUrl: str) -> str:
        if longUrl in self.long_to_short:
            return self.long_to_short[longUrl]
        while True:
            code = ''.join(random.choice(self.alphabet) for _ in range(6))
            short_url = "http://tinyurl.com/" + code
            if short_url not in self.short_to_long:
                break
        self.long_to_short[longUrl] = short_url
        self.short_to_long[short_url] = longUrl
        return short_url

    def decode(self, shortUrl: str) -> str:
        return self.short_to_long[shortUrl]


# Your Codec object will be instantiated and called as such:
# codec = Codec()
# codec.decode(codec.encode(url))
