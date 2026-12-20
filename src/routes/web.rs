use laravel::prelude::*;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/hello", async || "Hello World from Rusty");

    route.fallback(async || laravel::abort(404));
}
