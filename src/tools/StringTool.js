export default class StringTool {
    static getDigit(s) {
        // const numArr = str.match(/\d+/g)
        return s.match(/\d+\.\d+/g).join('');
    }

    static getChinese(strValue) {
        if (strValue != null && strValue !== "") {
            const reg = /[\u4e00-\u9fa5]/g;
            return strValue.match(reg).join("");
        } else {
            return "";
        }
    }

    static removeChinese(strValue) {
        if (strValue != null && strValue !== "") {
            const reg = /[\u4e00-\u9fa5]/g;
            return strValue.replace(reg, "");
        } else
            return "";
    }

    static isEmpty(str) {
        if (str == null || typeof str === undefined || typeof str === 'undefined' || str === 'null' || str === 'undefined' || str.constructor.name === '' || String(str).trim().length <= 0) {
            return true
        } else if (typeof str === 'object') {
            return JSON.stringify(str) === '{}'
        } else {
            return false
        }
    }

    static notEmpty(str) {
        if (typeof str === 'number') {
            return true
        }
        if (str != null && typeof str !== 'undefined' && str !== '' && str !== 'undefined' && JSON.stringify(str) !== '{}') {
            if (str.constructor.name === 'Object') {
                if (Object.keys(str).length === 0) {
                    return false
                }
            }
            return true
        } else {
            return false
        }
    }

    static getUUID() {
        return Math.floor((Math.random() * 10000000) + 1).toString()
    }

    static getBirthdayFromIdentityCard(idCard) {
        let birthday = ''
        if (idCard && idCard !== '') {
            if (idCard.length === 15) {
                birthday = '19' + idCard.substr(6, 6)
            } else if (idCard.length === 18) {
                birthday = idCard.substr(6, 8)
            }
            birthday = birthday.replace(/(.{4})(.{2})/, '$1-$2-')
        }
        return birthday
    }

    static isChinese(t) {
        let r = /^[\u4E00-\u9FA5]+$/
        return r.test(t)
    }

    static isNumber(val) {
        const regPos = /^[0-9]+.?[0-9]*/
        return regPos.test(val)
    }

    static toChineseNumber(n) {
        if (!Number.isInteger(n) && n < 0) {
            throw Error('please input natural number')
        }
        const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
        const position = ['', '十', '百', '千', '万', '十万', '百万', '千万', '亿', '十亿', '百亿', '千亿']
        const charArray = String(n).split('')
        let result = ''
        let prevIsSZero = false
        for (let i = 0; i < charArray.length; i++) {
            const ch = charArray[i]
            if (ch !== '0' && !prevIsSZero) {
                result += digits[parseInt(ch)] + position[charArray.length - i - 1]
            } else if (ch === '0') {
                prevIsSZero = true
            } else if (ch !== '0' && prevIsSZero) {
                result += '零' + digits[parseInt(ch)] + position[charArray.length] - i - 1
            }
        }
        if (n < 100) {
            result = result.replace('一十', '十')
        }
        return result
    }

    static getCurrentURLParameter(v) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(v)
    }

    static getURLParameter(v, _urlSearch) {
        // const queryString = window.location.search;
        const urlParams = new URLSearchParams(_urlSearch);
        return urlParams.get(v)
    }
    static generateMonth(){
        return Array.from(Array(12), (_, index) => ('0' + (index + 1)).slice(-2))
    }

    static isEmpty2 = value => {
        if (!value && value !== 0) return true
        if(Array.isArray(value)){
            if(!value.length) return true
            return value.every(this.isEmpty2)
        }
        if (typeof value === 'object') {
            return Object.values(value).every(this.isEmpty2)
        }
        return false
    }
}
