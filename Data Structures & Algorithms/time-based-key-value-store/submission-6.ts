interface Entry{
    value:string;
    timestamp: number;
}

class TimeMap {

    private keyStore:Map<string, Entry[]>;

    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, _value: string, _timestamp: number): void {
        
        let obj:Entry[] = this.keyStore.get(key);
        //if this name exists
        if(obj)
        {
            obj.push({value:_value,timestamp:_timestamp});
        }
        else{
            this.keyStore.set(key,[{value:_value,timestamp:_timestamp}] );
        }

    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        let obj:Entry[] = this.keyStore.get(key);
        if(!obj)
        {
            return "";
        }
        let l = 0;
        let r = obj.length-1;
        while( l <= r)
        {
            let m = Math.floor((r-l)/2) + l;
            let e:Entry = obj[m];
            if(e.timestamp === timestamp)
            {
                return e.value;
            }
            if(r === obj.length-1 && obj[r].timestamp < timestamp)
            {
                return obj[r].value;
            }
            if(obj[m+1])
            {
                let next:Entry = obj[m+1];
                if(next && next.timestamp === timestamp)
                {
                    return next.value;
                }
                if((next && next.timestamp > timestamp) && e.timestamp < timestamp)
                {
                    return e.value;
                }
            }
            
            if(e.timestamp < timestamp)
            {
                l = m+1;
            }
            else{
                r = m-1;
            }
        }
        return "";
    }
    /*
    get(key: string, timestamp: number): string {
        let obj:Entry[] = this.keyStore.get(key);
        if(!obj)
        {
            return "";
        }
        for(let i:number = 0; i < obj.length ; i++)
        {
            let e:Entry = obj[i];
            let next:Entry = obj[i+1];
            if(e.timestamp === timestamp)
            {
                return e.value;
            }
            if(next && next.timestamp === timestamp)
            {
                return next.value;
            }
            if((next && next.timestamp > timestamp) && e.timestamp < timestamp)
            {
                return e.value;
            }

            if(i === obj.length-1 && e.timestamp < timestamp)
            {
                return e.value;
            }
        }

        return "";
    }
    */
}
