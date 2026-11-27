var uniquePaths = function(m, n) {
    let dp=Array.from({ length:m},()=> new Array(n).fill(0));
    return countPaths(m-1,n-1,dp);
};
var countPaths= function(row,col,dp){
    if(row===0|| col===0){
        return 1;
    }
    if(dp[row][col]!==0){
        return dp[row][col];
    }
    dp[row][col]= countPaths(row-1,col,dp) + countPaths(row,col-1,dp);
    return dp[row][col];
};
