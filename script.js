const regionSelect = document.getElementById('region');
const provinceSelect = document.getElementById('province');
const citySelect = document.getElementById('city');
const barangaySelect = document.getElementById('barangay');

const baseURL = 'https://psgc.gitlab.io/api';

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Network response was not ok');
  return await response.json();
}

async function loadRegions() {
  const regions = await fetchData(`${baseURL}/regions/`);
  regions.forEach((region) => {
    const option = document.createElement('option');
    option.value = region.code;
    option.textContent = region.name;
    regionSelect.appendChild(option);
  });
}

async function loadProvinces(regionCode) {
  provinceSelect.innerHTML = '<option value="">-- Select Province --</option>';
  citySelect.innerHTML =
    '<option value="">-- Select City/Municipality --</option>';
  barangaySelect.innerHTML = '<option value="">-- Select Barangay --</option>';

  const provinces = await fetchData(
    `${baseURL}/regions/${regionCode}/provinces/`
  );
  provinces.forEach((province) => {
    const option = document.createElement('option');
    option.value = province.code;
    option.textContent = province.name;
    provinceSelect.appendChild(option);
  });
}

async function loadCities(provinceCode) {
  citySelect.innerHTML =
    '<option value="">-- Select City/Municipality --</option>';
  barangaySelect.innerHTML = '<option value="">-- Select Barangay --</option>';
  const cities = await fetchData(
    `${baseURL}/provinces/${provinceCode}/cities-municipalities/`
  );
  cities.forEach((city) => {
    const option = document.createElement('option');
    option.value = city.code;
    option.textContent = city.name;
    citySelect.appendChild(option);
  });
}

async function loadBarangays(cityCode) {
  barangaySelect.innerHTML = '<option value="">-- Select Barangay --</option>';
  const barangays = await fetchData(
    `${baseURL}/cities-municipalities/${cityCode}/barangays/`
  );
  barangays.forEach((brgy) => {
    const option = document.createElement('option');
    option.value = brgy.code;
    option.textContent = brgy.name;
    barangaySelect.appendChild(option);
  });
}

// Event Listeners
regionSelect.addEventListener('change', () => {
  const selectedRegion = regionSelect.value;
  if (selectedRegion) {
    loadProvinces(selectedRegion);
  }
});

provinceSelect.addEventListener('change', () => {
  const selectedProvince = provinceSelect.value;
  if (selectedProvince) {
    loadCities(selectedProvince);
  }
});

citySelect.addEventListener('change', () => {
  const selectedCity = citySelect.value;
  if (selectedCity) {
    loadBarangays(selectedCity);
  }
});

// Initial Load
loadRegions();
