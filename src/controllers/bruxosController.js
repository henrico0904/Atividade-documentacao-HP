import dados from "../models/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
  const resultado = bruxos;

  res.status(200).json({
    total: bruxos.length,
    bruxos: resultado,
    message: "Lista de bruxos convocada com sucesso",
  });
};

const getBruxosById = (req, res) => {
  let id = parseInt(req.params.id);

  const bruxo = bruxos.find((b) => b.id == id);

  if (bruxo)
    res.status(200).json({
      sucess: true,
      bruxo: bruxo,
    });
  res.status(404).json({
    status: 404,
    success: false,
    message: "Wizard not found in Hogwarts registry",
    error: "WIZARD_NOT_FOUND",
    suggestions: [
      "Check the wizard name spelling",
      "Verify if the wizard is registered",
    ],
  });
};

const createBruxo = (req, res) => {
  const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } =
    req.body;

  if (!nome || !casa || !anoNascimento || !especialidade || !nivelMagia) {
    return res.status(400).json({
      status: 400,
      success: false,
      message: "Invalid spell casting parameters",
      error: "VALIDATION_ERROR",
      details: {
        house: "House selection is required",
      },
    });
  }
  const bruxoExiste = bruxos.find(
    (b) => b.nome.toLowerCase() === nome.toLowerCase()
  );

  if (bruxoExiste) {
    res.status(409).json({
      status: 409,
      success: false,
      message: "Wizard already enrolled at Hogwarts",
      error: "DUPLICATE_WIZARD",
      existingId: 142,
    });
  }

  const novoBruxo = {
    id: bruxos.length + 1,
    nome: nome,
    casa: casa,
    anoNascimento: anoNascimento,
    especialidade: especialidade,
    nivelMagia: nivelMagia,
    ativo: ativo,
  };

  bruxos.push(novoBruxo);

  if (novoBruxo)
    res.status(201).json({
      sucess: true,
      message: "Bruxo cadastrado com sucesso",
      bruxo: novoBruxo,
    });
};

const deleteBruxo = (req, res) => {
  let id = parseInt(req.params.id);

  const bruxoParaRemover = bruxos.find((b) => b.id === id);

  if (!bruxoParaRemover) {
    return res.status(404).json({
      sucess: false,
      message: `Esse bruxo não existe, ${id}`,
    });
  }

  const bruxosFiltrados = bruxos.filter((bruxo) => bruxo.id != id);

  bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

  res.status(200).json({
    sucess: true,
    message: "O bruxo foi Removido com sucesso",
    bruxoRemovido: bruxoParaRemover,
  });
};

const updateBruxo = (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } =
    req.body;

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "O id deve ser válido",
    });
  }

  const bruxoExiste = bruxos.find((b) => b.id === id);

  if (!bruxoExiste) {
    return res.status(404).json({
    "status": 404,
    "success": false,
    "message": "Cannot expel: Wizard not found in Hogwarts",
    "error": "WIZARD_NOT_FOUND"
    });
  }

  if (!casa) {
    return res.status(400).json({
      success: false,
      message: "O campo 'casa' precisa ser completo",
    });
  }

  if (!anoNascimento) {
    return res.status(400).json({
      success: false,
      message: "O ano de nascimento é obrigatório",
    });
  }

  const bruxosAtualizados = bruxos.map((bruxo) =>
    bruxo.id === id
      ? {
          ...bruxo,
          ...(nome && { nome }),
          ...(casa && { casa }),
          ...(anoNascimento && { anoNascimento }),
          ...(especialidade && { especialidade }),
          ...(nivelMagia && { nivelMagia }),
          ...(ativo !== undefined && {ativo})
        }
      : bruxo
  );

  bruxos.splice(0, bruxos.length, ...bruxosAtualizados);

  const bruxoAtualizado = bruxos.find((b) => b.id === id);

  res.status(200).json({
    success: true,
    message: "bruxo atualizado com sucesso",
    livro: bruxoAtualizado,
  });
};

export { getAllBruxos, getBruxosById, createBruxo, deleteBruxo, updateBruxo };
