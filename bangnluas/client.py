import grpc
import luas_pb2
import luas_pb2_grpc

def run():
    with grpc.insecure_channel('localhost:50051') as channel:
        stub = luas_pb2_grpc.LuasServiceStub(channel)

        # Persegi
        persegi = stub.HitungPersegi(luas_pb2.PersegiRequest(sisi=4))
        print(f"Luas Persegi (sisi 4): {persegi.luas}")

        # Persegi Panjang
        pp = stub.HitungPersegiPanjang(luas_pb2.PersegiPanjangRequest(panjang=5, lebar=3))
        print(f"Luas Persegi Panjang (5x3): {pp.luas}")

        # Segitiga
        segitiga = stub.HitungSegitiga(luas_pb2.SegitigaRequest(alas=6, tinggi=4))
        print(f"Luas Segitiga (alas 6, tinggi 4): {segitiga.luas}")

        # Lingkaran
        lingkaran = stub.HitungLingkaran(luas_pb2.LingkaranRequest(jari_jari=7))
        print(f"Luas Lingkaran (r=7): {lingkaran.luas}")

if __name__ == '__main__':
    run()
