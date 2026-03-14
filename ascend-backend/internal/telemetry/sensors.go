package telemetry

import (
	"bufio"
	"log"
	"strconv"
	"strings"
	"time"

	"github.com/tarm/serial"
)

type DroneData struct {
	Altitude    float64 `json:"altitude"`
	Battery     float64 `json:"battery"`
	IsArmed     bool    `json:"isArmed"`
	Distance    float64 `json:"distance"`
	AreaScanned float64 `json:"areaScanned"`
	Confidence  float64 `json:"confidence"`
}

func StreamSensors(hub *Hub) {
	config := &serial.Config{Name: "/dev/ttyAMA0", Baud: 11520}
	s, err := serial.OpenPort(config)
	if err != nil {
		log.Println("Serial error(stimulating data): ", err)
		simulateData(hub)
		return
	}

	scanner := bufio.NewScanner(s)
	for scanner.Scan() {
		line := scanner.Text()
		parts := strings.Split(line, ",")
		if len(parts) >= 3 {
			alt, _ := strconv.ParseFloat(parts[0], 64)
			batt, _ := strconv.ParseFloat(parts[1], 64)
			armed := parts[2] == "1"

			hub.Broadcast(DroneData{
				Altitude: alt,
				Battery:  batt,
				IsArmed:  armed,
			})
		}
	}
}

func simulateData(hub *Hub) {
	for {
		hub.Broadcast(DroneData{
			Altitude:    5.0 + (0.1 * float64(time.Now().Unix()%10)),
			Battery:     11.6,
			IsArmed:     true,
			Distance:    12.5,
			AreaScanned: 45.0,
		})
		time.Sleep(200 * time.Millisecond)
	}
}
