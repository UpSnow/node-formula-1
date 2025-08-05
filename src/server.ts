import fastify from "fastify";
import { drivers, teams } from "./repository/fomurla1-repository";

import cors from "@fastify/cors"
import { DriversParams } from "./model/formula1.model";



const server = fastify({logger: true});

server.register(cors,{
    origin : "*",
});


server.get("/teams",async( request , response) =>{
    response.type("application/json").code(200);
    return {teams}

});

server.get("/drivers", async(request, response)=>{
    response.type("application/json").code(200);
    return {drivers}

});

server.get<{Params:DriversParams}>("/drivers/:id",async(request,response)=>{
    const id =parseInt(request.params.id)

    const driver = drivers.find((d) => d.id === id)


    if(!driver){
        response.type("application/json").code(404);
        return {message: "Driver Not Found"}

    }else{
        response.type("application/json").code(200);
        return {driver}
    }

})

server.listen({port: 3333}, ()=>{
    console.log("server init")
})