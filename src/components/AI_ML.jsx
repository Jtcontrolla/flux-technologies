import ServiceChapter from './services/ServiceChapter';
import { SERVICE_DETAILS } from '../data/serviceDetails';

const INDEX = SERVICE_DETAILS.findIndex((s) => s.id === 'ai-ml');

export default function AI_ML () {
    return <ServiceChapter {...SERVICE_DETAILS[INDEX]} index={INDEX} />;
}
