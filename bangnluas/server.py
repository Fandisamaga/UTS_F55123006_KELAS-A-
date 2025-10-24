from concurrent import futures
import grpc
import luas_pb2
import luas_pb2_grpc
import math

class LuasServiceServicer(luas_pb2_grpc.LuasServiceServicer):
    def HitungPersegi(self, request, context):
        luas = request.sisi ** 2
        return luas_pb2.LuasResponse(luas=luas)

    def HitungPersegiPanjang(self, request, context):
        luas = request.panjang * request.lebar
        return luas_pb2.LuasResponse(luas=luas)

    def HitungSegitiga(self, request, context):
        luas = 0.5 * request.alas * request.tinggi
        return luas_pb2.LuasResponse(luas=luas)

    def HitungLingkaran(self, request, context):
        luas = math.pi * (request.jari_jari ** 2)
        return luas_pb2.LuasResponse(luas=luas)

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    luas_pb2_grpc.add_LuasServiceServicer_to_server(LuasServiceServicer(), server)
    server.add_insecure_port('[::]:50051')
    print("Server gRPC berjalan di port 50051...")
    server.start()
    server.wait_for_termination()

if __name__ == '__main__':
    serve()
