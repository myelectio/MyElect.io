import { createClient } from "@myelect.io/client";
import { cache } from "react";

const getApi = cache(createClient);

export default getApi;
