import data from './data.json';

export const dataFormatter = () => {
    let labels: string[] = [];
    let values: number[] = [];
    let forecast_value: { min: number; max: number }[] = [];
    const keys = Object.keys(data);

    const events = data.events;

    keys.forEach((key) => {
        if (key === 'data') {
            for (const [key, value] of Object.entries(data.data)) {
                labels.push(key);
                values.push(value);
                forecast_value.push({
                    min: 0,
                    max: 0,
                });
            }
        }

        if (key === 'forecast') {
            for (const [key, forecast_val] of Object.entries(data.forecast)) {
                labels.push(key);
                values.push(forecast_val.avg);
                forecast_value.push({
                    min: forecast_val.avg - forecast_val.low,
                    max: forecast_val.high - forecast_val.avg,
                });
            }
        }
    });

    return {
        labels,
        values,
        forecast_value,
        events,
    };
};
