package httpapi

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHealthMengembalikanStatusOK(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/v1/health", nil)
	rec := httptest.NewRecorder()

	NewRouter().ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin %d", rec.Code, http.StatusOK)
	}

	var body healthResponse
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatalf("respons bukan JSON valid: %v", err)
	}
	if body.Status != "ok" {
		t.Errorf("status body = %q, ingin \"ok\"", body.Status)
	}
	if body.Mode != "SIMULASI" {
		t.Errorf("mode = %q, ingin \"SIMULASI\"", body.Mode)
	}
}

func TestHealthMenolakMetodeSelainGET(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/api/v1/health", nil)
	rec := httptest.NewRecorder()

	NewRouter().ServeHTTP(rec, req)

	if rec.Code != http.StatusMethodNotAllowed {
		t.Fatalf("status = %d, ingin %d", rec.Code, http.StatusMethodNotAllowed)
	}
}
