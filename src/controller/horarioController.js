import connect from "../db/connect.js";

export default class horarioController {

    static createHorario(req, res) {
        const { dia_semana, hora_inicio, hora_fim, id_medico } = req.body;

        const query = "INSERT INTO horario (dia_semana, hora_inicio, hora_fim, id_medico) VALUES (?, ?, ?, ?)";

        connect.query(query, [dia_semana, hora_inicio, hora_fim, id_medico], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro interno do servidor." });
            }
            return res.status(201).json({ message: "Horário cadastrado com sucesso.", id_horario: results.insertId });
        });
    }

    static getAllHorarios(req, res) {
        const query = "SELECT h.id_horario, h.dia_semana, h.hora_inicio, h.hora_fim, m.nome AS nome_medico FROM horario h JOIN medico m ON m.id_medico = h.id_medico";

        connect.query(query, (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro interno do servidor." });
            }
            return res.status(200).json(results);
        });
    }

    static getHorarioById(req, res) {
        const { id } = req.params;

        const query = "SELECT h.id_horario, h.dia_semana, h.hora_inicio, h.hora_fim, m.nome AS nome_medico FROM horario h JOIN medico m ON m.id_medico = h.id_medico WHERE h.id_horario = ?";

        connect.query(query, [id], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro interno do servidor." });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: "Horário não encontrado." });
            }
            return res.status(200).json(results[0]);
        });
    }

    static updateHorario(req, res) {
        const { id } = req.params;
        const { dia_semana, hora_inicio, hora_fim, id_medico } = req.body;

        const query = "UPDATE horario SET dia_semana = ?, hora_inicio = ?, hora_fim = ?, id_medico = ? WHERE id_horario = ?";

        connect.query(query, [dia_semana, hora_inicio, hora_fim, id_medico, id], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro interno do servidor." });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: "Horário não encontrado." });
            }
            return res.status(200).json({ message: "Horário atualizado com sucesso." });
        });
    }

    static deleteHorario(req, res) {
        const { id } = req.params;

        connect.query("DELETE FROM horario WHERE id_horario = ?", [id], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro interno do servidor." });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: "Horário não encontrado." });
            }
            return res.status(200).json({ message: "Horário excluído com sucesso." });
        });
    }
}
