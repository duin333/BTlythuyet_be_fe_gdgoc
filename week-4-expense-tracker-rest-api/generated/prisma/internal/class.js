"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "sqlite",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../generated/prisma\"\n}\n\ndatasource db {\n  provider = \"sqlite\"\n}\n\nenum TransactionType {\n  INCOME\n  EXPENSE\n}\n\nmodel Category {\n  id          Int             @id @default(autoincrement())\n  name        String\n  type        TransactionType\n  description String?\n  createdAt   DateTime        @default(now())\n  updatedAt   DateTime        @updatedAt\n\n  transactions Transaction[]\n\n  @@unique([name, type])\n}\n\nmodel Transaction {\n  id     Int             @id @default(autoincrement())\n  title  String\n  amount Int\n  type   TransactionType\n  date   DateTime        @default(now())\n  note   String?\n\n  categoryId Int\n  category   Category @relation(fields: [categoryId], references: [id], onDelete: Restrict)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([categoryId])\n  @@index([date])\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Category\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"type\",\"kind\":\"enum\",\"type\":\"TransactionType\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"transactions\",\"kind\":\"object\",\"type\":\"Transaction\",\"relationName\":\"CategoryToTransaction\"}],\"dbName\":null,\"schema\":null},\"Transaction\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"amount\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"type\",\"kind\":\"enum\",\"type\":\"TransactionType\"},{\"name\":\"date\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"note\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"categoryId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"category\",\"kind\":\"object\",\"type\":\"Category\",\"relationName\":\"CategoryToTransaction\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"category\",\"transactions\",\"_count\",\"Category.findUnique\",\"Category.findUniqueOrThrow\",\"Category.findFirst\",\"Category.findFirstOrThrow\",\"Category.findMany\",\"data\",\"Category.createOne\",\"Category.createMany\",\"Category.createManyAndReturn\",\"Category.updateOne\",\"Category.updateMany\",\"Category.updateManyAndReturn\",\"create\",\"update\",\"Category.upsertOne\",\"Category.deleteOne\",\"Category.deleteMany\",\"having\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Category.groupBy\",\"Category.aggregate\",\"Transaction.findUnique\",\"Transaction.findUniqueOrThrow\",\"Transaction.findFirst\",\"Transaction.findFirstOrThrow\",\"Transaction.findMany\",\"Transaction.createOne\",\"Transaction.createMany\",\"Transaction.createManyAndReturn\",\"Transaction.updateOne\",\"Transaction.updateMany\",\"Transaction.updateManyAndReturn\",\"Transaction.upsertOne\",\"Transaction.deleteOne\",\"Transaction.deleteMany\",\"Transaction.groupBy\",\"Transaction.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"title\",\"amount\",\"TransactionType\",\"type\",\"date\",\"note\",\"categoryId\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"contains\",\"startsWith\",\"endsWith\",\"not\",\"name\",\"description\",\"every\",\"some\",\"none\",\"name_type\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "eRYgCwQAAE4AIC4AAEgAMC8AAAkAEDAAAEgAMDECAAAAATUAAEs1IjlAAE0AITpAAE0AIUYBAEoAIUcBAEwAIUsAAFEAIAEAAAABACANAwAAUAAgLgAATwAwLwAAAwAQMAAATwAwMQIASQAhMgEASgAhMwIASQAhNQAASzUiNkAATQAhNwEATAAhOAIASQAhOUAATQAhOkAATQAhAgMAAHMAIDcAAFIAIA0DAABQACAuAABPADAvAAADABAwAABPADAxAgAAAAEyAQBKACEzAgBJACE1AABLNSI2QABNACE3AQBMACE4AgBJACE5QABNACE6QABNACEDAAAAAwAgAQAABAAwAgAABQAgAQAAAAMAIAEAAAABACAKBAAATgAgLgAASAAwLwAACQAQMAAASAAwMQIASQAhNQAASzUiOUAATQAhOkAATQAhRgEASgAhRwEATAAhAgQAAHIAIEcAAFIAIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAcEAABxACAxAgAAAAE1AAAANQI5QAAAAAE6QAAAAAFGAQAAAAFHAQAAAAEBCwAADgAgBjECAAAAATUAAAA1AjlAAAAAATpAAAAAAUYBAAAAAUcBAAAAAQELAAAQADABCwAAEAAwBwQAAGQAIDECAFkAITUAAFo1IjlAAFsAITpAAFsAIUYBAFgAIUcBAFwAIQIAAAABACALAAATACAGMQIAWQAhNQAAWjUiOUAAWwAhOkAAWwAhRgEAWAAhRwEAXAAhAgAAAAkAIAsAABUAIAIAAAAJACALAAAVACADAAAAAQAgEgAADgAgEwAAEwAgAQAAAAEAIAEAAAAJACAGBQAAXwAgGAAAYAAgGQAAYwAgGgAAYgAgGwAAYQAgRwAAUgAgCS4AAEcAMC8AABwAEDAAAEcAMDECADYAITUAADg1IjlAADkAITpAADkAIUYBADcAIUcBADoAIQMAAAAJACABAAAbADAXAAAcACADAAAACQAgAQAACgAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAKAwAAXgAgMQIAAAABMgEAAAABMwIAAAABNQAAADUCNkAAAAABNwEAAAABOAIAAAABOUAAAAABOkAAAAABAQsAACQAIAkxAgAAAAEyAQAAAAEzAgAAAAE1AAAANQI2QAAAAAE3AQAAAAE4AgAAAAE5QAAAAAE6QAAAAAEBCwAAJgAwAQsAACYAMAoDAABdACAxAgBZACEyAQBYACEzAgBZACE1AABaNSI2QABbACE3AQBcACE4AgBZACE5QABbACE6QABbACECAAAABQAgCwAAKQAgCTECAFkAITIBAFgAITMCAFkAITUAAFo1IjZAAFsAITcBAFwAITgCAFkAITlAAFsAITpAAFsAIQIAAAADACALAAArACACAAAAAwAgCwAAKwAgAwAAAAUAIBIAACQAIBMAACkAIAEAAAAFACABAAAAAwAgBgUAAFMAIBgAAFQAIBkAAFcAIBoAAFYAIBsAAFUAIDcAAFIAIAwuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzAgA2ACE1AAA4NSI2QAA5ACE3AQA6ACE4AgA2ACE5QAA5ACE6QAA5ACEDAAAAAwAgAQAAMQAwFwAAMgAgAwAAAAMAIAEAAAQAMAIAAAUAIAwuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzAgA2ACE1AAA4NSI2QAA5ACE3AQA6ACE4AgA2ACE5QAA5ACE6QAA5ACENBQAAPwAgGAAARgAgGQAAPwAgGgAAPwAgGwAAPwAgOwIAAAABPAIAAAAEPQIAAAAEPgIAAAABPwIAAAABQAIAAAABQQIAAAABRQIARQAhDgUAAD8AIBoAAEQAIBsAAEQAIDsBAAAAATwBAAAABD0BAAAABD4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUBAEMAIQcFAAA_ACAaAABCACAbAABCACA7AAAANQI8AAAANQg9AAAANQhFAABBNSILBQAAPwAgGgAAQAAgGwAAQAAgO0AAAAABPEAAAAAEPUAAAAAEPkAAAAABP0AAAAABQEAAAAABQUAAAAABRUAAPgAhDgUAADwAIBoAAD0AIBsAAD0AIDsBAAAAATwBAAAABT0BAAAABT4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUBADsAIQ4FAAA8ACAaAAA9ACAbAAA9ACA7AQAAAAE8AQAAAAU9AQAAAAU-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDAQAAAAFEAQAAAAFFAQA7ACEIOwIAAAABPAIAAAAFPQIAAAAFPgIAAAABPwIAAAABQAIAAAABQQIAAAABRQIAPAAhCzsBAAAAATwBAAAABT0BAAAABT4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUBAD0AIQsFAAA_ACAaAABAACAbAABAACA7QAAAAAE8QAAAAAQ9QAAAAAQ-QAAAAAE_QAAAAAFAQAAAAAFBQAAAAAFFQAA-ACEIOwIAAAABPAIAAAAEPQIAAAAEPgIAAAABPwIAAAABQAIAAAABQQIAAAABRQIAPwAhCDtAAAAAATxAAAAABD1AAAAABD5AAAAAAT9AAAAAAUBAAAAAAUFAAAAAAUVAAEAAIQcFAAA_ACAaAABCACAbAABCACA7AAAANQI8AAAANQg9AAAANQhFAABBNSIEOwAAADUCPAAAADUIPQAAADUIRQAAQjUiDgUAAD8AIBoAAEQAIBsAAEQAIDsBAAAAATwBAAAABD0BAAAABD4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUBAEMAIQs7AQAAAAE8AQAAAAQ9AQAAAAQ-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDAQAAAAFEAQAAAAFFAQBEACENBQAAPwAgGAAARgAgGQAAPwAgGgAAPwAgGwAAPwAgOwIAAAABPAIAAAAEPQIAAAAEPgIAAAABPwIAAAABQAIAAAABQQIAAAABRQIARQAhCDsIAAAAATwIAAAABD0IAAAABD4IAAAAAT8IAAAAAUAIAAAAAUEIAAAAAUUIAEYAIQkuAABHADAvAAAcABAwAABHADAxAgA2ACE1AAA4NSI5QAA5ACE6QAA5ACFGAQA3ACFHAQA6ACEKBAAATgAgLgAASAAwLwAACQAQMAAASAAwMQIASQAhNQAASzUiOUAATQAhOkAATQAhRgEASgAhRwEATAAhCDsCAAAAATwCAAAABD0CAAAABD4CAAAAAT8CAAAAAUACAAAAAUECAAAAAUUCAD8AIQs7AQAAAAE8AQAAAAQ9AQAAAAQ-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDAQAAAAFEAQAAAAFFAQBEACEEOwAAADUCPAAAADUIPQAAADUIRQAAQjUiCzsBAAAAATwBAAAABT0BAAAABT4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUBAD0AIQg7QAAAAAE8QAAAAAQ9QAAAAAQ-QAAAAAE_QAAAAAFAQAAAAAFBQAAAAAFFQABAACEDSAAAAwAgSQAAAwAgSgAAAwAgDQMAAFAAIC4AAE8AMC8AAAMAEDAAAE8AMDECAEkAITIBAEoAITMCAEkAITUAAEs1IjZAAE0AITcBAEwAITgCAEkAITlAAE0AITpAAE0AIQwEAABOACAuAABIADAvAAAJABAwAABIADAxAgBJACE1AABLNSI5QABNACE6QABNACFGAQBKACFHAQBMACFMAAAJACBNAAAJACACNQAAADUCRgEAAAABAAAAAAAAAVEBAAAAAQVRAgAAAAFXAgAAAAFYAgAAAAFZAgAAAAFaAgAAAAEBUQAAADUCAVFAAAAAAQFRAQAAAAEFEgAAdQAgEwAAeAAgTgAAdgAgTwAAdwAgVAAAAQAgAxIAAHUAIE4AAHYAIFQAAAEAIAAAAAAACxIAAGUAMBMAAGoAME4AAGYAME8AAGcAMFAAAGgAIFEAAGkAMFIAAGkAMFMAAGkAMFQAAGkAMFUAAGsAMFYAAGwAMAgxAgAAAAEyAQAAAAEzAgAAAAE1AAAANQI2QAAAAAE3AQAAAAE5QAAAAAE6QAAAAAECAAAABQAgEgAAcAAgAwAAAAUAIBIAAHAAIBMAAG8AIAELAAB0ADANAwAAUAAgLgAATwAwLwAAAwAQMAAATwAwMQIAAAABMgEASgAhMwIASQAhNQAASzUiNkAATQAhNwEATAAhOAIASQAhOUAATQAhOkAATQAhAgAAAAUAIAsAAG8AIAIAAABtACALAABuACAMLgAAbAAwLwAAbQAQMAAAbAAwMQIASQAhMgEASgAhMwIASQAhNQAASzUiNkAATQAhNwEATAAhOAIASQAhOUAATQAhOkAATQAhDC4AAGwAMC8AAG0AEDAAAGwAMDECAEkAITIBAEoAITMCAEkAITUAAEs1IjZAAE0AITcBAEwAITgCAEkAITlAAE0AITpAAE0AIQgxAgBZACEyAQBYACEzAgBZACE1AABaNSI2QABbACE3AQBcACE5QABbACE6QABbACEIMQIAWQAhMgEAWAAhMwIAWQAhNQAAWjUiNkAAWwAhNwEAXAAhOUAAWwAhOkAAWwAhCDECAAAAATIBAAAAATMCAAAAATUAAAA1AjZAAAAAATcBAAAAATlAAAAAATpAAAAAAQQSAABlADBOAABmADBQAABoACBUAABpADAAAgQAAHIAIEcAAFIAIAgxAgAAAAEyAQAAAAEzAgAAAAE1AAAANQI2QAAAAAE3AQAAAAE5QAAAAAE6QAAAAAEGMQIAAAABNQAAADUCOUAAAAABOkAAAAABRgEAAAABRwEAAAABAgAAAAEAIBIAAHUAIAMAAAAJACASAAB1ACATAAB5ACAIAAAACQAgCwAAeQAgMQIAWQAhNQAAWjUiOUAAWwAhOkAAWwAhRgEAWAAhRwEAXAAhBjECAFkAITUAAFo1IjlAAFsAITpAAFsAIUYBAFgAIUcBAFwAIQIEBgIFAAMBAwABAQQHAAAAAAUFAAgYAAkZAAoaAAsbAAwAAAAAAAUFAAgYAAkZAAoaAAsbAAwBAwABAQMAAQUFABEYABIZABMaABQbABUAAAAAAAUFABEYABIZABMaABQbABUGAgEHCAEICwEJDAEKDQEMDwENEQQOEgUPFAEQFgQRFwYUGAEVGQEWGgQcHQcdHg0eHwIfIAIgIQIhIgIiIwIjJQIkJwQlKA4mKgInLAQoLQ8pLgIqLwIrMAQsMxAtNBY"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map