<%@page import="java.sql.*" %>
<html>
<head>

</head>
<body>
<div style="margin-top: 50px;">
<%
Class.forName("com.mysql.jdbc.Driver");
Connection con=DriverManager.getConnection("jdbc:mysql://localhost:3306/school","root","reddy@7272");
Statement stmt=con.createStatement();
int i=stmt.executeUpdate("insert into sample values(103,'Ansfas', 'AIML')");
if(i>0)
{
out.print("Data is Inserted Successfully");
}
else
{
out.print("Data is not Inserted, Recheck logic");
}
con.close();
%>
</div>
<a href='index.html'><span>Back</span></a>
</body>
</html>