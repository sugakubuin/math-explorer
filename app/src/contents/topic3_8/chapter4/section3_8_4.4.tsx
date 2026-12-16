import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GroupExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群 <InlineMath math="G" /> に正規部分群 <InlineMath math="N" /> があれば、<InlineMath math="G" /> は <InlineMath math="N" /> と商群 <InlineMath math="G/N" /> という 2 つの小さな群から組み立てられていると考えられます。直積や半直積はその組み立て方の特別な場合ですが、<InlineMath math="Q_8" /> のようにどちらにも当てはまらない群もあります。この節では、組み立て方を一般的に扱う枠組みとして群の拡大を導入し、半直積になる場合を「分裂」という条件で特徴づけます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">短完全列と拡大</h2>

            <p className="leading-relaxed">
                正規部分群とその商群の関係は、準同型の列として表すと見通しがよくなります。<InlineMath math="1" /> は自明な群 <InlineMath math="\{e\}" /> を表します。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (短完全列と拡大)">
                <p>群と準同型の列</p>
                <BlockMath math="1 \to N \xrightarrow{\ \iota\ } G \xrightarrow{\ \pi\ } Q \to 1" />
                <p>で、<InlineMath math="\iota" /> が単射、<InlineMath math="\pi" /> が全射であり、<InlineMath math="\mathrm{Im}\,\iota = \ker \pi" /> を満たすものを短完全列（short exact sequence）という。このとき <InlineMath math="G" /> を <InlineMath math="N" /> による <InlineMath math="Q" /> の拡大（extension）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (短完全列の例)">
                <p>(1) 符号 <InlineMath math="\mathrm{sgn} : S_n \to \{\pm 1\}" />（<InlineMath math="n \geq 2" />）は全射で、核は <InlineMath math="A_n" /> である。包含写像と合わせて <InlineMath math="1 \to A_n \to S_n \to \{\pm 1\} \to 1" /> は短完全列である。</p>
                <p>(2) <InlineMath math="\iota(x) = 2x" />、<InlineMath math="\pi(y) = y \bmod 2" /> とすると、<InlineMath math="1 \to \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 1" /> は短完全列である。<InlineMath math="\iota" /> の像 <InlineMath math="\{0, 2\}" /> は <InlineMath math="\pi" /> の核に一致する。</p>
                <p>(3) <InlineMath math="Q_8" /> の中心 <InlineMath math="\{\pm 1\}" /> による商群は位数 4 で、どの元 <InlineMath math="g" /> も <InlineMath math="g^2 \in \{\pm 1\}" /> を満たすので、すべての元の位数が 2 以下であり、クラインの四元群 <InlineMath math="V_4" /> と同型である。包含写像と商写像により <InlineMath math="1 \to \{\pm 1\} \to Q_8 \to V_4 \to 1" /> は短完全列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                短完全列は、正規部分群と商群の組を言い換えたものにすぎません。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (拡大の基本性質)">
                <p>短完全列 <InlineMath math="1 \to N \xrightarrow{\iota} G \xrightarrow{\pi} Q \to 1" /> について、<InlineMath math="\iota(N)" /> は <InlineMath math="G" /> の正規部分群で <InlineMath math="N" /> と同型であり、<InlineMath math="G/\iota(N) \cong Q" /> である。とくに <InlineMath math="G" /> が有限なら <InlineMath math="|G| = |N|\,|Q|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\iota(N) = \ker \pi" /> は準同型の核なので正規部分群であり（2-8 群論I の Theorem 5.2-1）、<InlineMath math="\iota" /> は単射なので <InlineMath math="N \cong \iota(N)" /> である。<InlineMath math="\pi" /> は全射なので、第一同型定理（2-8 群論I の Theorem 6.1-1）より <InlineMath math="G/\ker \pi \cong Q" /> である。有限の場合はラグランジュの定理より <InlineMath math="|G| = |\iota(N)|\,[G : \iota(N)] = |N|\,|Q|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、<InlineMath math="N" /> と <InlineMath math="Q" /> を与えても、拡大 <InlineMath math="G" /> は一通りには決まりません。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (拡大は一意でない)">
                <p><InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> による <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> の拡大として、Example 4.4-1 (2) の <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> がある。一方、<InlineMath math="V_4 = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> も、<InlineMath math="\iota(x) = (x, 0)" /> と第 2 成分への射影 <InlineMath math="\pi" /> によって <InlineMath math="1 \to \mathbb{Z}/2\mathbb{Z} \to V_4 \to \mathbb{Z}/2\mathbb{Z} \to 1" /> という短完全列を与える。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は位数 4 の元をもち <InlineMath math="V_4" /> はもたないので、2 つの拡大は同型でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分裂拡大</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="V_4" /> の違いは、商群 <InlineMath math="Q" /> を <InlineMath math="G" /> の中に部分群として「持ち上げられる」かどうかにあります。これを準同型の言葉で定式化します。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (分裂と切断)">
                <p>短完全列 <InlineMath math="1 \to N \xrightarrow{\iota} G \xrightarrow{\pi} Q \to 1" /> に対し、<InlineMath math="\pi \circ s = \mathrm{id}_Q" /> を満たす準同型 <InlineMath math="s : Q \to G" /> を切断（section）という。切断が存在するとき、この短完全列（拡大）は分裂する（split）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (分裂する例と分裂しない例)">
                <p>(1) <InlineMath math="s(1) = e" />、<InlineMath math="s(-1) = (1\,2)" /> とすると、<InlineMath math="(1\,2)^2 = e" /> より <InlineMath math="s" /> は準同型で、<InlineMath math="\mathrm{sgn}((1\,2)) = -1" /> より <InlineMath math="\mathrm{sgn} \circ s = \mathrm{id}" /> である。よって <InlineMath math="1 \to A_n \to S_n \to \{\pm 1\} \to 1" /> は分裂する。</p>
                <p>(2) <InlineMath math="\mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}" /> の切断 <InlineMath math="s" /> があったとすると、<InlineMath math="s(1)" /> は <InlineMath math="\pi(s(1)) = 1" /> より 1 か 3 であり、どちらも位数 4 である。しかし準同型なので <InlineMath math="2s(1) = s(2 \cdot 1) = s(0) = 0" /> となり、矛盾する。よってこの拡大は分裂しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分裂する拡大は、ちょうど半直積になる拡大です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (分裂拡大と半直積)">
                <p>短完全列 <InlineMath math="1 \to N \xrightarrow{\iota} G \xrightarrow{\pi} Q \to 1" /> について、次は同値である。</p>
                <p>(1) この拡大は分裂する。</p>
                <p>(2) <InlineMath math="G" /> は <InlineMath math="\iota(N)" /> とある部分群 <InlineMath math="H" /> の内部半直積である。</p>
                <p>このとき <InlineMath math="H \cong Q" /> であり、ある準同型 <InlineMath math="\varphi : Q \to \mathrm{Aut}(N)" /> について <InlineMath math="G \cong N \rtimes_\varphi Q" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：切断 <InlineMath math="s" /> をとり、<InlineMath math="H = s(Q)" /> とおく。<InlineMath math="g \in \iota(N) \cap H" /> なら <InlineMath math="g = s(x)" /> と書け、<InlineMath math="x = \pi(s(x)) = \pi(g) = e" />（<InlineMath math="\iota(N) = \ker \pi" /> より）なので <InlineMath math="g = s(e) = e" /> である。任意の <InlineMath math="g \in G" /> について <InlineMath math="h = s(\pi(g)) \in H" /> とおくと、<InlineMath math="\pi(gh^{-1}) = \pi(g)\pi(g)^{-1} = e" /> なので <InlineMath math="gh^{-1} \in \iota(N)" /> であり、<InlineMath math="g \in \iota(N)H" /> である。よって <InlineMath math="G" /> は <InlineMath math="\iota(N)" /> と <InlineMath math="H" /> の内部半直積である。</p>
                <p className="mt-4">(2) ならば (1)：<InlineMath math="\pi" /> を <InlineMath math="H" /> に制限した <InlineMath math="\pi|_H" /> の核は <InlineMath math="H \cap \iota(N) = \{e\}" /> なので単射である。像は <InlineMath math="\pi(H) = \pi(\iota(N)H) = \pi(G) = Q" /> なので全射である。よって <InlineMath math="\pi|_H : H \to Q" /> は同型であり、その逆写像 <InlineMath math="s" /> は <InlineMath math="\pi \circ s = \mathrm{id}_Q" /> を満たす切断である。</p>
                <p className="mt-4">最後の主張：(2) の状況で <InlineMath math="H \cong Q" />、<InlineMath math="\iota(N) \cong N" /> なので、Theorem 4.2-1 より <InlineMath math="G \cong \iota(N) \rtimes H \cong N \rtimes_\varphi Q" /> である。ここで <InlineMath math="\varphi_x(n) = \iota^{-1}(s(x)\,\iota(n)\,s(x)^{-1})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="Q_8" /> が半直積でないことも、分裂の言葉で確かめられます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-4 (<InlineMath math="Q_8" /> の拡大は分裂しない)</span>}>
                <p><InlineMath math="1 \to \{\pm 1\} \to Q_8 \xrightarrow{\pi} V_4 \to 1" /> の切断 <InlineMath math="s" /> があったとする。<InlineMath math="V_4" /> の単位元でない元 <InlineMath math="x" /> は位数 2 なので、<InlineMath math="s(x)^2 = s(x^2) = 1" /> であり、<InlineMath math="s(x)" /> は位数 2 以下の元、すなわち <InlineMath math="\pm 1" /> である。しかし <InlineMath math="\pi(\pm 1)" /> は単位元なので <InlineMath math="\pi(s(x)) = x" /> に反する。実際、<InlineMath math="x" /> の持ち上げ（<InlineMath math="\pi" /> で <InlineMath math="x" /> に写る元）は <InlineMath math="\pm i" />、<InlineMath math="\pm j" />、<InlineMath math="\pm k" /> のいずれかで、すべて位数 4 である。よってこの拡大は分裂しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                切断が <InlineMath math="Q" /> から <InlineMath math="G" /> への持ち上げであるのに対し、<InlineMath math="G" /> から <InlineMath math="N" /> への引き戻しが存在する場合は、拡大は直積になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (直積になる拡大)">
                <p>短完全列 <InlineMath math="1 \to N \xrightarrow{\iota} G \xrightarrow{\pi} Q \to 1" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="r \circ \iota = \mathrm{id}_N" /> を満たす準同型 <InlineMath math="r : G \to N" />（レトラクション（retraction））が存在する。</p>
                <p>(2) 同型 <InlineMath math="\theta : G \to N \times Q" /> で、すべての <InlineMath math="n \in N" />、<InlineMath math="g \in G" /> について <InlineMath math="\theta(\iota(n)) = (n, e)" /> かつ <InlineMath math="\theta(g)" /> の第 2 成分が <InlineMath math="\pi(g)" /> であるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：<InlineMath math="\theta(g) = (r(g), \pi(g))" /> と定めると、<InlineMath math="\theta" /> は準同型で、<InlineMath math="\theta(\iota(n)) = (n, e)" /> を満たす。<InlineMath math="K = \ker r" /> とおく。</p>
                <p className="mt-4">単射であること：<InlineMath math="\theta(g) = (e, e)" /> なら <InlineMath math="g \in \ker \pi = \iota(N)" /> なので <InlineMath math="g = \iota(n)" /> と書け、<InlineMath math="n = r(\iota(n)) = r(g) = e" /> より <InlineMath math="g = e" /> である。</p>
                <p className="mt-4">全射であること：まず <InlineMath math="G = \iota(N)K" /> を示す。<InlineMath math="g \in G" /> について <InlineMath math="k = \iota(r(g))^{-1}g" /> とおくと <InlineMath math="r(k) = r(g)^{-1}r(g) = e" /> なので <InlineMath math="k \in K" /> で、<InlineMath math="g = \iota(r(g))\,k" /> である。よって <InlineMath math="Q = \pi(G) = \pi(\iota(N)K) = \pi(K)" /> である。<InlineMath math="(n, x) \in N \times Q" /> が与えられたら、<InlineMath math="\pi(k) = x" /> となる <InlineMath math="k \in K" /> をとり <InlineMath math="g = \iota(n)k" /> とおくと、<InlineMath math="r(g) = n" />、<InlineMath math="\pi(g) = x" /> なので <InlineMath math="\theta(g) = (n, x)" /> である。</p>
                <p className="mt-4">(2) ならば (1)：<InlineMath math="r" /> を <InlineMath math="\theta" /> と第 1 成分への射影の合成とすれば、<InlineMath math="r(\iota(n)) = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の中の <InlineMath math="K = \ker r" /> は <InlineMath math="\iota(N)" /> と共通部分が自明で <InlineMath math="G = \iota(N)K" /> を満たすので、<InlineMath math="G" /> は <InlineMath math="\iota(N)" /> と <InlineMath math="K" /> の内部直積であり、Theorem 4.1-1 の状況になっています。分裂してもレトラクションがあるとは限りません。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-5 (<InlineMath math="S_3" /> にはレトラクションがない)</span>}>
                <p>拡大 <InlineMath math="1 \to A_3 \to S_3 \to \{\pm 1\} \to 1" /> は Example 4.4-3 (1) より分裂する。しかしレトラクション <InlineMath math="r : S_3 \to A_3" /> が存在すれば、Proposition 4.4-2 より <InlineMath math="S_3 \cong A_3 \times \{\pm 1\}" /> となり、右辺はアーベル群なので <InlineMath math="S_3" /> が非可換であることに反する。よってレトラクションは存在しない。この拡大は半直積ではあるが直積ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                どのような拡大が分裂するかについては、次のような一般的な結果が知られています。
            </p>

            <ContentBox type="remark" title="拡大の分類とコホモロジー">
                <p>有限群の拡大 <InlineMath math="1 \to N \to G \to Q \to 1" /> で <InlineMath math="|N|" /> と <InlineMath math="|Q|" /> が互いに素なら、拡大は必ず分裂します（シューア＝ツァッセンハウスの定理）。Example 4.4-2 や Example 4.4-4 で分裂しない拡大が現れたのは、<InlineMath math="|N|" /> と <InlineMath math="|Q|" /> がともに 2 の冪だったからです。<InlineMath math="N" /> がアーベル群の場合、与えられた作用をもつ拡大の同型類は、群のコホモロジー <InlineMath math="H^2(Q, N)" /> で分類されます。これはホモロジー代数で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「群の拡大」について見てきました。最後に、要点をまとめておきます。次の第5章では「自由群と群の表示」を学びます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>短完全列 <InlineMath math="1 \to N \to G \to Q \to 1" /> は、正規部分群 <InlineMath math="N" /> と商群 <InlineMath math="Q \cong G/N" /> の組を表し、<InlineMath math="G" /> を拡大という。拡大は <InlineMath math="N" /> と <InlineMath math="Q" /> だけでは決まらない。</li>
                    <li>切断 <InlineMath math="s : Q \to G" /> が存在する（分裂する）ことと、<InlineMath math="G" /> が半直積 <InlineMath math="N \rtimes Q" /> であることは同値である。</li>
                    <li>レトラクション <InlineMath math="r : G \to N" /> が存在することと、<InlineMath math="G" /> が直積 <InlineMath math="N \times Q" /> であることは同値である。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> や <InlineMath math="Q_8" /> の拡大は分裂しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
