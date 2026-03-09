export const URL_API = "https://api.themoviedb.org/3";
export const TMDB_READ_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMTM2ZDJjYmU0NTY5YjdiMDFhNzdjZjRmMTU3OTE0MCIsIm5iZiI6MTc3MjcyMTg3My45OTUwMDAxLCJzdWIiOiI2OWE5OTZkMTYyMmQ0MjQ1ZmUzMmExYTMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Eg8mqf2TWtGPqp7lUsabQrhaX2j9OkuUz7J9mLXQ7rc"; // token v4 (read access token)

export const TMDB_HEADERS = {
  Authorization: `Bearer ${TMDB_READ_TOKEN}`,
  "Content-Type": "application/json;charset=utf-8",
};
