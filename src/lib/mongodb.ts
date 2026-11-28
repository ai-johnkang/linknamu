import { MongoClient } from "mongodb";

// 클릭 수를 저장할 데이터베이스 이름
const DB_NAME = "linknamu";

const uri = process.env.MONGODB_URI;

// 개발 서버는 코드가 바뀔 때마다 모듈을 다시 불러오므로,
// 연결을 전역에 보관해 두고 재사용합니다. (연결이 계속 늘어나는 것을 방지)
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. (.env.local 확인)");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri)
      .connect()
      .catch((error) => {
        // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비워 둡니다.
        globalForMongo._mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb() {
  const client = await getClient();
  return client.db(DB_NAME);
}
