describe("Sistem Pengurusan Produk", () => {

  const url = "http://127.0.0.1:5500/index.html";

  /* =========================
     UJIAN PAPARAN
  ========================= */
  it("Ujian Paparan - Tajuk & Jadual", () => {
    cy.visit(url);

    cy.contains("Sistem Pengurusan Produk").should("exist");

    // tunggu data API load
    cy.get("tbody tr", { timeout: 15000 })
      .should("have.length.at.least", 1);
  });

  /* =========================
     UJIAN BORANG
  ========================= */
  it("Ujian Borang - Tambah Produk", () => {
    cy.visit(url);

    // tunggu table ready
    cy.get("tbody tr", { timeout: 15000 })
      .should("exist");

    cy.get("#name").type("Produk Test");
    cy.get("#category").type("Elektronik");
    cy.get("#price").type("100");

    cy.get("form").submit();

    // verify data muncul
    cy.contains("Produk Test", { timeout: 15000 })
      .should("exist");
  });

  /* =========================
     UJIAN HAPUS (FIXED STABLE)
  ========================= */
  it("Ujian Hapus Produk", () => {
    cy.visit(url);

    // tunggu data load
    cy.get("tbody tr", { timeout: 15000 })
      .should("have.length.at.least", 1);

    cy.get("tbody tr").then(rows => {
      const count = rows.length;

      // click dalam row (lebih stable daripada .delete)
      cy.get("tbody tr")
        .first()
        .within(() => {
          cy.get("button").click();
        });

      // confirm row berkurang
      cy.get("tbody tr", { timeout: 15000 })
        .should("have.length.lessThan", count);
    });
  });

});