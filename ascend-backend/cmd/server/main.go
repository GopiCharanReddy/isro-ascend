package main

import (
	"ascend-backend/internal/telemetry"
	"fmt"
	"net/http"
)

func main() {
	hub := telemetry.NewHub()

	go telemetry.StreamSensors(hub)

	http.HandleFunc("/ws", hub.HandleWS)

	port := ":8080"
	fmt.Printf("Ascend backend running on %s\n", port)

	if err := http.ListenAndServe(port, nil); err != nil {
		fmt.Printf("Failed to start server: %s\n", err)
	}
}
