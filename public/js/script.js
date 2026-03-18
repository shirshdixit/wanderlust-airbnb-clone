// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

;
(() => {
  const locationInput = document.querySelector('#location')
  const countryInput = document.querySelector('#country')
  const previewCard = document.querySelector('#location-preview')

  if (!locationInput || !countryInput || !previewCard) {
    return
  }

  const previewHeading = document.querySelector('#preview-heading')
  const previewStatus = document.querySelector('#preview-status')
  const previewMapWrapper = document.querySelector('#preview-map-wrapper')
  const previewMap = document.querySelector('#preview-map')
  let debounceTimer
  let activeRequest = 0

  const setPreviewState = ({ heading, status, showMap = false, tone = 'muted' }) => {
    previewCard.classList.remove('d-none')
    previewHeading.textContent = heading
    previewStatus.textContent = status
    previewStatus.className = `mb-0 text-${tone}`
    previewMapWrapper.classList.toggle('d-none', !showMap)
  }

  const renderPreviewMap = ({ lat, lng }, label) => {
    previewMap.setAttribute('center', `${lat},${lng}`)
    previewMap.setAttribute('zoom', '11')
    previewMap.innerHTML = `<gmp-advanced-marker position="${lat},${lng}" title="${label}"></gmp-advanced-marker>`
  }

  const loadPreview = async () => {
    const location = locationInput.value.trim()
    const country = countryInput.value.trim()

    if (!location || !country) {
      previewCard.classList.add('d-none')
      previewMap.innerHTML = ''
      return
    }

    const requestId = ++activeRequest
    setPreviewState({
      heading: 'Checking location...',
      status: 'Resolving this place with Google Geocoding.',
    })

    try {
      const params = new URLSearchParams({ location, country })
      const response = await fetch(`/listings/preview-location?${params.toString()}`)
      const data = await response.json()

      if (requestId !== activeRequest) {
        return
      }

      if (!response.ok) {
        throw new Error(data.error || 'Unable to preview this location')
      }

      const [lng, lat] = data.geometry.coordinates
      const label = data.formattedAddress || `${location}, ${country}`

      setPreviewState({
        heading: label,
        status: 'Confirm this is the place you want before creating the listing.',
        showMap: true,
        tone: 'success',
      })
      renderPreviewMap({ lat, lng }, label)
    } catch (error) {
      if (requestId !== activeRequest) {
        return
      }

      previewMap.innerHTML = ''
      setPreviewState({
        heading: 'Location not confirmed',
        status: error.message,
        showMap: false,
        tone: 'danger',
      })
    }
  }

  const queuePreview = () => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(loadPreview, 450)
  }

  locationInput.addEventListener('input', queuePreview)
  countryInput.addEventListener('input', queuePreview)
  locationInput.addEventListener('blur', loadPreview)
  countryInput.addEventListener('blur', loadPreview)
})()
const taxPrices = document.querySelectorAll(".tax-info");
const afterTaxes = document.querySelectorAll(".tax-show");
const taxBtn = document.querySelector("#switchCheckDefault");

if (taxBtn && taxPrices.length && afterTaxes.length) {
  taxBtn.addEventListener("change", () => {
    const showTotalAfterTaxes = taxBtn.checked;

    for (const taxPrice of taxPrices) {
      taxPrice.style.textDecoration = showTotalAfterTaxes ? "line-through" : "none";
    }

    for (const afterTax of afterTaxes) {
      afterTax.style.display = showTotalAfterTaxes ? "inline" : "none";
    }
  });
}
