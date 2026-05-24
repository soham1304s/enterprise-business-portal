import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const existingEmployee = await prisma.employee.findFirst();

  const data = {
    employeeId: "NJ001",
    firstName: "Ruchika",
    lastName: "Gupta",
    email: "info@nexusjobs.in",
    status: "Active",
    type: "Not provided",
    department: "N/A",
    designation: "N/A",
    hardSkill: "Technical",
    softSkill: "Communication",
    identityDocs: {
      aadhar: "Not provided",
      pan: "Not provided",
      esic: "Not provided"
    },
    addresses: {
      current: {
        address: "Not provided",
        city: "Not provided",
        state: "Not provided",
        pin: "Not provided"
      },
      permanent: {
        address: "Not provided",
        city: "Not provided",
        state: "Not provided",
        pin: "Not provided"
      }
    },
    education: {
      ssc: "Not provided",
      hsc: "Not provided",
      degree: "Not provided"
    },
    // We can just leave bankDetails as undefined so it says "No bank details have been provided yet"
    bankDetails: undefined,
    createdAt: new Date("2026-05-18T00:00:00.000Z")
  };

  if (existingEmployee) {
    console.log("Updating existing employee...");
    await prisma.employee.update({
      where: { id: existingEmployee.id },
      data: data
    });
  } else {
    console.log("Creating new employee...");
    await prisma.employee.create({
      data: data
    });
  }

  console.log("Done!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
