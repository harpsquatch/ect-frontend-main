import React from 'react';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { GOOGLE_MAP_API } from '../../config';

const SearchPlaces = () => (
    <div>
        <GooglePlacesAutocomplete apiKey={GOOGLE_MAP_API} />
    </div>
);

export default SearchPlaces;
