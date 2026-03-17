import { HomePage } from "../pageObjects/homePage";

describe('MD1', () => {
  beforeEach(() => {
    HomePage.visit();
  });

  it("grids", () => {
    // Cilcks and validates highlighted items
    cy.get("#demo-tab-grid").click();
    cy.get(".list-group-item").contains("Two").click().should("have.class", "active");;
    cy.get(".list-group-item").contains("Four").click().should("have.class", "active");;
    cy.get(".list-group-item").contains("Six").click().should("have.class", "active");;
    cy.get(".list-group-item").contains("Eight").click().should("have.class", "active");;

    // Validates not highlighted items
    cy.get(".list-group-item").contains("One").should("not.have.class", "active");
    cy.get(".list-group-item").contains("Three").should("not.have.class", "active");
    cy.get(".list-group-item").contains("Five").should("not.have.class", "active");
    cy.get(".list-group-item").contains("Seven").should("not.have.class", "active");
    cy.get(".list-group-item").contains("Nine").should("not.have.class", "active");
  });
});