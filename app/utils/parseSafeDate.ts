
const parseSafeDate = (input?: string):Date | null => {
    if (!input) return null;

    const iso = input.replace(" ", "T");
    const parsed = new Date(iso);
  
    return isNaN(parsed.getTime()) ? null : parsed;
  
}

export default parseSafeDate