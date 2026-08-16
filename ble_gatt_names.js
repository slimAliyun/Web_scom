(function (global) {
  var SERVICES = {
    "1800": "Generic Access",
    "1801": "Generic Attribute",
    "1802": "Immediate Alert",
    "1803": "Link Loss",
    "1804": "Tx Power",
    "1805": "Current Time",
    "1806": "Reference Time Update Service",
    "1807": "Next DST Change Service",
    "1808": "Glucose",
    "1809": "Health Thermometer",
    "180A": "Device Information",
    "180D": "Heart Rate",
    "180E": "Phone Alert Status Service",
    "180F": "Battery Service",
    "1810": "Blood Pressure",
    "1811": "Alert Notification Service",
    "1812": "Human Interface Device",
    "1813": "Scan Parameters",
    "1814": "Running Speed and Cadence",
    "1815": "Automation IO",
    "1816": "Cycling Speed and Cadence",
    "1818": "Cycling Power",
    "1819": "Location and Navigation",
    "181A": "Environmental Sensing",
    "181B": "Body Composition",
    "181C": "User Data",
    "181D": "Weight Scale",
    "181E": "Bond Management Service",
    "181F": "Continuous Glucose Monitoring",
    "1821": "Indoor Positioning",
    "1822": "Pulse Oximeter Service",
    "1825": "Object Transfer Service",
    "1826": "Fitness Machine",
    "183A": "Insulin Delivery"
  };

  var CHARS = {
    "2A00": "Device Name",
    "2A01": "Appearance",
    "2A02": "Peripheral Privacy Flag",
    "2A03": "Reconnection Address",
    "2A04": "Peripheral Preferred Connection Parameters",
    "2A05": "Service Changed",
    "2A06": "Alert Level",
    "2A07": "Tx Power Level",
    "2A08": "Date Time",
    "2A0F": "Local Time Information",
    "2A14": "Reference Time Information",
    "2A18": "Glucose Measurement",
    "2A19": "Battery Level",
    "2A1A": "Battery Power State",
    "2A1C": "Temperature Measurement",
    "2A1D": "Temperature Type",
    "2A1E": "Intermediate Temperature",
    "2A21": "Measurement Interval",
    "2A22": "Boot Keyboard Input Report",
    "2A23": "System ID",
    "2A24": "Model Number String",
    "2A25": "Serial Number String",
    "2A26": "Firmware Revision String",
    "2A27": "Hardware Revision String",
    "2A28": "Software Revision String",
    "2A29": "Manufacturer Name String",
    "2A2A": "IEEE 11073-20601 Regulatory Certification Data List",
    "2A2B": "Current Time",
    "2A31": "Scan Refresh",
    "2A32": "Boot Keyboard Output Report",
    "2A33": "Boot Mouse Input Report",
    "2A34": "Glucose Measurement Context",
    "2A35": "Blood Pressure Measurement",
    "2A36": "Intermediate Cuff Pressure",
    "2A37": "Heart Rate Measurement",
    "2A38": "Body Sensor Location",
    "2A39": "Heart Rate Control Point",
    "2A3F": "Alert Status",
    "2A40": "Ringer Control Point",
    "2A41": "Ringer Setting",
    "2A42": "Alert Category ID Bit Mask",
    "2A43": "Alert Category ID",
    "2A44": "Alert Notification Control Point",
    "2A45": "Unread Alert Status",
    "2A46": "New Alert",
    "2A47": "Supported New Alert Category",
    "2A48": "Supported Unread Alert Category",
    "2A49": "Blood Pressure Feature",
    "2A4A": "HID Information",
    "2A4B": "Report Map",
    "2A4C": "HID Control Point",
    "2A4D": "Report",
    "2A4E": "Protocol Mode",
    "2A4F": "Scan Interval Window",
    "2A50": "PnP ID",
    "2A51": "Glucose Feature",
    "2A52": "Record Access Control Point",
    "2A53": "RSC Measurement",
    "2A54": "RSC Feature",
    "2A55": "SC Control Point",
    "2A56": "Digital",
    "2A58": "Analog",
    "2A5A": "Aggregate",
    "2A5B": "CSC Measurement",
    "2A5C": "CSC Feature",
    "2A5D": "Sensor Location",
    "2A5E": "PLX Spot-Check Measurement",
    "2A5F": "PLX Continuous Measurement",
    "2A60": "PLX Features",
    "2A63": "Cycling Power Measurement",
    "2A64": "Cycling Power Vector",
    "2A65": "Cycling Power Feature",
    "2A66": "Cycling Power Control Point",
    "2A67": "Location and Speed Characteristic",
    "2A68": "Navigation",
    "2A69": "Position Quality",
    "2A6A": "LN Feature",
    "2A6B": "LN Control Point",
    "2A6D": "Pressure",
    "2A6E": "Temperature",
    "2A6F": "Humidity",
    "2A76": "UV Index",
    "2A77": "Irradiance",
    "2A7A": "Heat Index",
    "2A8A": "First Name",
    "2A8C": "Gender",
    "2A8D": "Age",
    "2A90": "Last Name",
    "2A9B": "Body Composition Feature",
    "2A9C": "Body Composition Measurement",
    "2A9D": "Weight Measurement",
    "2A9E": "Weight Scale Feature",
    "2AA3": "Barometric Pressure Trend",
    "2AA4": "Bond Management Control Point",
    "2AA5": "Bond Management Features",
    "2AA6": "Central Address Resolution",
    "2AA7": "CGM Measurement",
    "2AA8": "CGM Feature",
    "2AA9": "CGM Status",
    "2AAA": "CGM Session Start Time",
    "2AAB": "CGM Session Run Time",
    "2AAC": "CGM Specific Ops Control Point",
    "2ABD": "OTS Feature",
    "2ABE": "Object Name",
    "2ABF": "Object Type",
    "2AC0": "Object Size",
    "2AC1": "Object First-Created",
    "2AC2": "Object Last-Modified",
    "2AC3": "Object ID",
    "2AC4": "Object Properties",
    "2AC5": "Object Action Control Point",
    "2AC6": "Object List Control Point",
    "2AC7": "Object List Filter",
    "2AC8": "Object Changed",
    "2ACC": "Fitness Machine Feature",
    "2ACD": "Treadmill Data",
    "2ACE": "Cross Trainer Data",
    "2AD1": "Rower Data",
    "2AD2": "Indoor Bike Data",
    "2AD3": "Training Status",
    "2AD4": "Supported Speed Range",
    "2AD5": "Supported Inclination Range",
    "2AD6": "Supported Resistance Level Range",
    "2AD8": "Supported Power Range",
    "2AD9": "Fitness Machine Control Point",
    "2ADA": "Fitness Machine Status",
    "2B29": "Client Supported Features",
    "2B2A": "Database Hash",
    "2B3A": "Server Supported Features"
  };

  var BASE16 = /^0000([0-9A-F]{4})00001000800000805F9B34FB$/;

  function normalizeUuid(uuid) {
    return String(uuid || "").trim().toUpperCase().replace(/^0X/, "").replace(/[^0-9A-F]/g, "");
  }

  function toUuid16(hex) {
    if (!hex) return "";
    if (hex.length <= 4) return hex.padStart(4, "0");
    if (hex.length === 8 && hex.slice(0, 4) === "0000") return hex.slice(4);
    if (hex.length === 32) {
      var m = hex.match(BASE16);
      return m ? m[1] : "";
    }
    return "";
  }

  function dash128(hex) {
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }

  function describeGattUuid(uuid) {
    var raw = String(uuid || "");
    var hex = normalizeUuid(raw);
    var id16 = toUuid16(hex);
    var name = id16 ? (SERVICES[id16] || CHARS[id16] || "") : "";
    if (name) return { name: name, paren: id16 };
    if (id16) return { name: "", paren: id16 };
    if (hex.length === 8) return { name: "", paren: hex };
    if (hex.length === 32) return { name: "", paren: dash128(hex) };
    return { name: "", paren: raw };
  }

  function lookupGattName(uuid) {
    var d = describeGattUuid(uuid);
    return d.name ? { name: d.name, id: d.paren } : null;
  }

  global.lookupGattName = lookupGattName;
  global.describeGattUuid = describeGattUuid;
})(typeof window !== "undefined" ? window : this);
