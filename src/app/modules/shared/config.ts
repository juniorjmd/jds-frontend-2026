
import * as ConfigColunmasTabla from  './colTablasConfig.json' ;
import { url } from '../../models/app.db.url';


export const columnasTablaCnfg = ConfigColunmasTabla;
export const confAmbiente = { get urlBaseBack(): string { return url.action; } };