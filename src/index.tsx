import { CSSProperties } from "react";

const StyleSheet = {
	create: <T extends Record<string, CSSProperties>>(styles: T): Readonly<T> =>
		Object.freeze(styles),
};

const mergeStyles = (...styles: (CSSProperties | false | null | undefined)[]): CSSProperties => {
	return Object.assign({}, ...styles.filter(Boolean));
};

export {
	StyleSheet as default,
	mergeStyles,
};