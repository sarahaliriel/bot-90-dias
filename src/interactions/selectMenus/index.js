import { roleSelectCustomIds } from '../../builders/rolesPanelBuilder.js';
import areaSelect from './areaSelect.js';
import colorSelect from './colorSelect.js';
import pingSelect from './pingSelect.js';
import technologySelect from './technologySelect.js';

export const selectMenuHandlers = new Map([
  [roleSelectCustomIds.colors, colorSelect],
  [roleSelectCustomIds.areas, areaSelect],
  [roleSelectCustomIds.technologies, technologySelect],
  [roleSelectCustomIds.pings, pingSelect],
]);
