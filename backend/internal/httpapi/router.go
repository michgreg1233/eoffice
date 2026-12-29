// Paket httpapi berisi router HTTP untuk API berversi /api/v1.
package httpapi

import (
	"encoding/json"
	"net/http"
)

// Versi kerangka. Naikkan saat kontrak API berubah.
const versiKerangka = "0.1.0"

type healthResponse struct {
	Status string `json:"status"`
	Versi  string `json:"versi"`
	Mode   string `json:"mode"`
}

// NewRouter membuat router untuk seluruh endpoint API.
// Tahap 1 baru memiliki endpoint pemeriksaan kesehatan.
func NewRouter() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/v1/health", handleHealth)
	return mux
}

func handleHealth(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(http.StatusOK)
	_ = json.NewEncoder(w).Encode(healthResponse{
		Status: "ok",
		Versi:  versiKerangka,
		Mode:   "SIMULASI",
	})
}
