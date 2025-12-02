FROM mongo:7

RUN apt-get update && apt-get install -y bash curl nano \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /work
CMD ["/bin/bash"]