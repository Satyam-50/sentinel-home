import { useEffect, useState } from "react";

const useIntruderTrigger = (delay = 15000) => {
	const [triggered, setTriggered] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => {
			setTriggered(true);
		}, delay);

		return () => clearTimeout(timer);
	}, [delay]);

	return triggered;
};

export default useIntruderTrigger;
