f=require('fs');[p]=f.globSync('/input/*');
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/([A-Z])\1*|.+\n/g,(m,c)=>c?m.length+c:''))