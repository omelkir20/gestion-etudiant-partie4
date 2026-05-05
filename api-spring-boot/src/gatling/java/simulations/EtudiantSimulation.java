package simulations;

import io.gatling.javaapi.core.*;
import io.gatling.javaapi.http.*;

import java.time.Duration;

import static io.gatling.javaapi.core.CoreDsl.*;
import static io.gatling.javaapi.http.HttpDsl.*;

/**
 * Simulation de stress pour l'API etudiant-service.
 * Objectif : valider le comportement sous charge de GET /api/etudiants
 * et mesurer les percentiles de temps de réponse.
 *
 * Lancer avec : mvn gatling:test
 */
public class EtudiantSimulation extends Simulation {

    HttpProtocolBuilder httpProtocol = http
            .baseUrl("http://localhost:8081")
            .acceptHeader("application/json")
            .contentTypeHeader("application/json");

    // Scénario 1 : Liste des étudiants
    ScenarioBuilder listScenario = scenario("Liste des étudiants")
            .exec(http("GET /api/etudiants")
                    .get("/api/etudiants")
                    .check(status().is(200)));

    // Scénario 2 : Création puis lecture
    ScenarioBuilder crudScenario = scenario("Créer et lire un étudiant")
            .exec(http("POST /api/etudiants")
                    .post("/api/etudiants")
                    .body(StringBody(session -> {
                        String rand = String.valueOf(System.nanoTime()).substring(0, 8);
                        return "{\"nom\":\"Load\",\"prenom\":\"Test\",\"cin\":\"" + rand + "\","
                                + "\"email\":\"load" + rand + "@test.com\","
                                + "\"anneeInscription\":2024,\"departement\":\"Info\"}";
                    }))
                    .check(status().is(201))
                    .check(jsonPath("$.id").saveAs("etudiantId")))
            .pause(Duration.ofMillis(200))
            .exec(http("GET /api/etudiants/{id}")
                    .get(session -> "/api/etudiants/" + session.getString("etudiantId"))
                    .check(status().is(200)));

    {
        setUp(
                // Montée progressive à 50 utilisateurs sur 30 secondes
                listScenario.injectOpen(
                        rampUsers(50).during(Duration.ofSeconds(30))
                ),
                // 10 utilisateurs constant pour le CRUD
                crudScenario.injectOpen(
                        constantUsersPerSec(5).during(Duration.ofSeconds(20))
                )
        ).protocols(httpProtocol)
         .assertions(
             // Temps de réponse moyen < 500ms
             global().responseTime().mean().lt(500),
             // 95e percentile < 1000ms
             global().responseTime().percentile3().lt(1000),
             // Taux de succès > 95%
             global().successfulRequests().percent().gt(95.0)
         );
    }
}
