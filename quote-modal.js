(() => {
    const modalMarkup = `
        <div class="modal fade quote-modal" id="quoteModal" tabindex="-1" aria-labelledby="quoteModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title fs-5" id="quoteModalLabel">Minta Penawaran</h2>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
                    </div>
                    <div class="modal-body p-0">
                        <div class="row g-0">
                            <div class="col-md-5">
                                <aside class="quote-aside">
                                    <div class="quote-icon"><i class="bi bi-lightning-charge" aria-hidden="true"></i></div>
                                    <span class="quote-kicker">Hyundai Rancaekek</span>
                                    <h3 class="mt-2">Cari tahu penawaran <span data-quote-model></span>.</h3>
                                    <p class="mt-3">Tim sales kami siap membantu memberi informasi sesuai kebutuhan Anda.</p>
                                    <ul class="mt-4">
                                        <li>Informasi harga dan ketersediaan</li>
                                        <li>Promo yang sedang berlaku</li>
                                        <li>Konsultasi pembelian tunai atau kredit</li>
                                    </ul>
                                </aside>
                            </div>
                            <div class="col-md-7">
                                <div class="quote-form-wrap">
                                    <p class="text-secondary mb-4">Lengkapi kontak Anda. Permintaan akan diteruskan ke sales melalui WhatsApp.</p>
                                    <form id="quoteForm">
                                        <input name="model" type="hidden">
                                        <div class="mb-3">
                                            <label class="form-label" for="quoteName">Nama</label>
                                            <input class="form-control" id="quoteName" name="name" type="text" autocomplete="name" placeholder="Nama Anda" required>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label" for="quotePhone">Nomor WhatsApp</label>
                                            <input class="form-control" id="quotePhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="Contoh: 0812 3456 7890" required>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label" for="quotePayment">Rencana pembelian</label>
                                            <select class="form-select" id="quotePayment" name="payment" required>
                                                <option value="" selected disabled>Pilih rencana pembelian</option>
                                                <option value="Tunai">Tunai</option>
                                                <option value="Kredit">Kredit</option>
                                                <option value="Masih konsultasi">Masih konsultasi</option>
                                            </select>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label" for="quoteMessage">Catatan atau pertanyaan <span class="fw-normal text-secondary">(opsional)</span></label>
                                            <textarea class="form-control" id="quoteMessage" name="message" rows="3" placeholder="Contoh: ingin tahu promo atau simulasi cicilan"></textarea>
                                        </div>
                                        <div class="form-check mb-3">
                                            <input class="form-check-input" id="quoteConsent" name="consent" type="checkbox" required>
                                            <label class="form-check-label small" for="quoteConsent">Saya bersedia dihubungi sales Hyundai Rancaekek terkait permintaan ini.</label>
                                        </div>
                                        <button class="btn quote-submit" type="submit"><i class="bi bi-whatsapp me-2" aria-hidden="true"></i>Kirim Permintaan</button>
                                        <p class="quote-privacy mt-3 mb-0">Data kontak digunakan untuk menindaklanjuti permintaan penawaran Anda.</p>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

    document.body.insertAdjacentHTML("beforeend", modalMarkup);

    const modal = document.querySelector("#quoteModal");
    const form = document.querySelector("#quoteForm");

    modal.addEventListener("show.bs.modal", function (event) {
        const model = event.relatedTarget && event.relatedTarget.getAttribute("data-model");
        if (!model) {
            throw new Error("Tombol penawaran harus memiliki nama model.");
        }

        modal.querySelector("[data-quote-model]").textContent = model;
        form.elements.model.value = model;
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const message = [
            "Halo Hyundai Rancaekek, saya ingin meminta penawaran.",
            `Nama: ${formData.get("name")}`,
            `Nomor WhatsApp: ${formData.get("phone")}`,
            `Model: ${formData.get("model")}`,
            `Rencana pembelian: ${formData.get("payment")}`,
            formData.get("message") ? `Pertanyaan/catatan: ${formData.get("message")}` : ""
        ].filter(Boolean).join("\n");

        window.open(`https://wa.me/62895404955160?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
})();
