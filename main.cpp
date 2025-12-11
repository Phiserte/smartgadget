#define _WIN32_WINNT 0x0A00
#include "httplib.h"
#include "json.hpp"
#include <vector>
#include <string>
#include <iostream>  // For logging

using json = nlohmann::json;

std::vector<json> gadgets;

int main() {
    httplib::Server svr;

    // Serve frontend folder
    svr.set_mount_point("/", "./public");

    // Test endpoint to confirm server is running
    svr.Get("/ping", [](const httplib::Request&, httplib::Response& res){
        std::cout << "[INFO] /ping accessed" << std::endl;
        res.set_content("Server is running!", "text/plain");
    });

    // Add gadget endpoint
    svr.Post("/add", [](const httplib::Request& req, httplib::Response& res){
        auto data = json::parse(req.body);
        gadgets.push_back(data);
        std::cout << "[INFO] Gadget added: " << data.dump() << std::endl;
        res.set_content("{\"status\":\"added\"}", "application/json");
    });

    // List gadgets endpoint
    svr.Get("/list", [](const httplib::Request&, httplib::Response& res){
        json out = gadgets;
        std::cout << "[INFO] /list accessed. Total gadgets: " << gadgets.size() << std::endl;
        res.set_content(out.dump(), "application/json");
    });

    std::cout << "[INFO] Smart Gadget Planner server running at http://localhost:8080" << std::endl;
    svr.listen("0.0.0.0", 8080);
}
