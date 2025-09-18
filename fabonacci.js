function fibonacci(n) {
    let f1 = 0
    let f2 = 1;

    for (let _ = 0; _ < n; ++_) {
        
        let next = f1 + f2; 
        f1 = f2;           
        f2 = next;
        console.log(f1);
    }
}
fibonacci(10);