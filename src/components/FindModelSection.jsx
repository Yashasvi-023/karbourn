import { useState, useEffect } from "react";
import { BRAND_OPTIONS, PHONE_CATALOG } from "../data/phoneCatalog";
import { useReveal } from "../utils/useReveal";

export default function FindModelSection() {
  const [cardRef, isRevealed] = useReveal(0.15);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModelIdx, setSelectedModelIdx] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [submittedResult, setSubmittedResult] = useState(null);

  const modelsForBrand = selectedBrand ? PHONE_CATALOG[selectedBrand] || [] : [];
  const selectedBrandLabel =
    BRAND_OPTIONS.find((b) => b.value === selectedBrand)?.label || "Brand";
  const selectedModel =
    selectedModelIdx !== "" ? modelsForBrand[Number(selectedModelIdx)] : null;

  useEffect(() => {
    const handleDocClick = () => setOpenDropdown(null);
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("click", handleDocClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleDocClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleBrandSelect = (brandValue) => {
    setSelectedBrand(brandValue);
    setSelectedModelIdx("");
    setSubmittedResult(null);
    setOpenDropdown(null);
  };

  const handleModelSelect = (idxStr) => {
    setSelectedModelIdx(idxStr);
    setOpenDropdown(null);
  };

  const handleOptionKeyDown = (e, callback) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      callback();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedBrand || !selectedModel) {
      setSubmittedResult({ type: "empty" });
      return;
    }
    setSubmittedResult({ type: "match", spec: selectedModel });
  };

  return (
    <section className="find-model-section" id="find-model">
      <div ref={cardRef} className={`find-model-card reveal-block${isRevealed ? " is-revealed" : ""}`}>
        <h2 className="section-heading section-heading-center">FIND YOUR DREAM MODEL</h2>
        <p className="section-subcopy">Choose options from below and find your customization</p>

        <form className="model-search-form" onSubmit={handleSubmit}>
          {/* Brand Dropdown */}
          <div className={`custom-select${openDropdown === "brand" ? " is-open" : ""}`}>
            <button
              type="button"
              className="custom-select-trigger"
              aria-haspopup="listbox"
              aria-expanded={openDropdown === "brand"}
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown((prev) => (prev === "brand" ? null : "brand"));
              }}
            >
              <span className={`custom-select-label${selectedBrand ? "" : " is-placeholder"}`}>
                {selectedBrandLabel}
              </span>
              <svg className="select-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
            <ul className="custom-select-menu" role="listbox" aria-label="Brand">
              {BRAND_OPTIONS.map((opt) => (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={selectedBrand === opt.value}
                  tabIndex={0}
                  className={selectedBrand === opt.value ? "is-selected" : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBrandSelect(opt.value);
                  }}
                  onKeyDown={(e) => handleOptionKeyDown(e, () => handleBrandSelect(opt.value))}
                >
                  {opt.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Model Dropdown */}
          <div
            className={`custom-select${!selectedBrand ? " is-disabled" : ""}${
              openDropdown === "model" ? " is-open" : ""
            }`}
          >
            <button
              type="button"
              className="custom-select-trigger"
              aria-haspopup="listbox"
              aria-expanded={openDropdown === "model"}
              disabled={!selectedBrand}
              onClick={(e) => {
                e.stopPropagation();
                if (!selectedBrand) return;
                setOpenDropdown((prev) => (prev === "model" ? null : "model"));
              }}
            >
              <span className={`custom-select-label${selectedModel ? "" : " is-placeholder"}`}>
                {selectedModel ? selectedModel.name : "Model"}
              </span>
              <svg className="select-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
            <ul className="custom-select-menu" role="listbox" aria-label="Model">
              {modelsForBrand.map((item, idx) => {
                const idxStr = String(idx);
                return (
                  <li
                    key={item.name}
                    role="option"
                    aria-selected={selectedModelIdx === idxStr}
                    tabIndex={0}
                    className={selectedModelIdx === idxStr ? "is-selected" : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleModelSelect(idxStr);
                    }}
                    onKeyDown={(e) => handleOptionKeyDown(e, () => handleModelSelect(idxStr))}
                  >
                    {item.name}
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="submit"
            className={`btn btn-slate search-submit-btn${selectedModel ? " is-ready" : ""}`}
          >
            SEARCH
          </button>
        </form>

        {submittedResult && (
          <div className="model-search-result">
            {submittedResult.type === "empty" ? (
              <div className="search-result-info">
                <h3>Select a Base Brand &amp; Model</h3>
                <p>
                  Choose your preferred flagship architecture above to preview KARBOURÑ bespoke
                  customizations.
                </p>
              </div>
            ) : (
              <>
                <div className="search-result-info">
                  <h3>
                    KARBOURÑ {submittedResult.spec.name}
                    <span className="search-result-price">{submittedResult.spec.price}</span>
                  </h3>
                  <p>
                    {submittedResult.spec.chassis} &nbsp;&middot;&nbsp; {submittedResult.spec.storage}{" "}
                    &nbsp;&middot;&nbsp; {submittedResult.spec.edition}
                  </p>
                </div>
                <a href="#contact-us" className="btn btn-slate">
                  CONFIGURE BESPOKE
                </a>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
