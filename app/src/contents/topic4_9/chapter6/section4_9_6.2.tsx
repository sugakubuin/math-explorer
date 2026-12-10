import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctorialityOfCohomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ホモロジー群では、連続写像 <InlineMath math="f : X \to Y" /> が、<InlineMath math="H_n(X) \to H_n(Y)" /> を導き、同じ向きの準同型でした。コホモロジー群では、向きが逆になり、<InlineMath math="H^n(Y) \to H^n(X)" /> という、引き戻しが得られます。本節では、この反変関手性と、ホモトピー不変性を示し、ホモロジーで成り立った、マイヤー＝ビートリス完全系列が、コホモロジーでも成り立つことを確認します。この確認のために、自由アーベル群からなるチェイン複体についての、代数的な補題を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">引き戻しとホモトピー不変性</h2>

            <p className="leading-relaxed">連続写像 <InlineMath math="f : X \to Y" /> が導く鎖写像 <InlineMath math="f_\# : C_n(X) \to C_n(Y)" /> の、双対をとります。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (引き戻し)">
                <p>コチェイン <InlineMath math="\varphi \in C^n(Y; G)" /> に対し、<InlineMath math="f^\# \varphi = \varphi \circ f_\# \in C^n(X; G)" /> を、<b>引き戻し（pullback）</b>という。<InlineMath math="f^\#" /> は、<InlineMath math="\delta" /> と可換で、コホモロジー群の準同型 <InlineMath math="f^* : H^n(Y; G) \to H^n(X; G)" /> を導く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (引き戻しの例)">
                <p>包含写像 <InlineMath math="i : A \to X" /> に対し、<InlineMath math="i^\#" /> は、コチェインの <InlineMath math="A" /> への制限である。また、定値写像 <InlineMath math="c : X \to \mathrm{pt}" /> が導く <InlineMath math="c^* : H^0(\mathrm{pt}; G) = G \to H^0(X; G)" /> は、<InlineMath math="g \in G" /> を、定数関数 <InlineMath math="g" /> にうつす。</p>
            </ContentBox>

            <p className="leading-relaxed">引き戻しは、写像の合成の順序を反対にします。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (反変関手性とクロネッカー積との整合)">
                <p>(1) <InlineMath math="(g \circ f)^* = f^* \circ g^*" />、<InlineMath math="\mathrm{id}^* = \mathrm{id}" /> である。</p>
                <p>(2) <InlineMath math="\langle f^* a, z \rangle = \langle a, f_* z \rangle" />（<InlineMath math="a \in H^n(Y; G)" />、<InlineMath math="z \in H_n(X)" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(g f)_\# = g_\# f_\#" /> を双対にとる。(2) コチェインのレベルで、<InlineMath math="(f^\# \varphi)(z) = \varphi(f_\# z)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">鎖ホモトピーは、双対をとっても、鎖ホモトピーになります。したがって、ホモトピー不変性が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (コホモロジーのホモトピー不変性)">
                <p><InlineMath math="f \simeq g : X \to Y" /> ならば、すべての <InlineMath math="n" /> と <InlineMath math="G" /> について、<InlineMath math="f^* = g^* : H^n(Y; G) \to H^n(X; G)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 の証明で、鎖ホモトピー <InlineMath math="P : C_n(X) \to C_{n+1}(Y)" /> で、<InlineMath math="g_\# - f_\# = \partial P + P \partial" /> を満たすものが構成されている。<InlineMath math="P^* \varphi = \varphi \circ P" /> とおくと、<InlineMath math="g^\# - f^\# = P^* \partial^* + \partial^* P^*" />、すなわち <InlineMath math="g^\# - f^\# = \delta P^* + P^* \delta" /> を得る。コサイクル <InlineMath math="\varphi" /> に対して、<InlineMath math="g^\# \varphi - f^\# \varphi = \delta(P^* \varphi)" /> は、コバウンダリーなので、<InlineMath math="g^* = f^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモトピー不変性の使い方を見ます。</p>

            <ContentBox type="example" title="Example 6.2-2 (ホモトピー不変性の応用)">
                <p>(1) ホモトピー同値 <InlineMath math="f : X \to Y" /> は、コホモロジー群の同型 <InlineMath math="f^*" /> を導く。特に、可縮空間では、<InlineMath math="H^n = 0" />（<InlineMath math="n \ge 1" />）、<InlineMath math="H^0 = G" /> である。</p>
                <p>(2) 球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 1" />）の写像 <InlineMath math="f" /> に対し、<InlineMath math="f^* : H^n(S^n) \to H^n(S^n)" /> は、写像度 <InlineMath math="\deg f" /> の倍写像である。実際、Proposition 6.1-3 と Proposition 6.2-1 (2) から、<InlineMath math="\langle f^* a, u \rangle = \langle a, f_* u \rangle = \deg f \cdot \langle a, u \rangle" /> である。</p>
                <p>(3) <InlineMath math="S^{n-1}" /> は <InlineMath math="D^n" /> のレトラクトでない。レトラクション <InlineMath math="r" /> があれば、<InlineMath math="r \circ i = \mathrm{id}" /> から、<InlineMath math="\mathrm{id} = i^* r^* : H^{n-1}(S^{n-1}) \to H^{n-1}(D^n) = 0 \to H^{n-1}(S^{n-1})" /> となり、<InlineMath math="H^{n-1}(S^{n-1}) = \mathbb{Z}" />（<InlineMath math="n \ge 2" />）に矛盾する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コホモロジーのマイヤー＝ビートリス完全系列</h2>

            <p className="leading-relaxed">ホモロジーの切除定理は、小さなチェインに関する、ホモロジー群の同型（Proposition 3.5-1）でした。この同型を、コホモロジーに移すには、鎖ホモトピー同値であることが必要です。自由アーベル群からなるチェイン複体では、ホモロジー群の同型から、これが従います。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (準同型を導く鎖写像のホモトピー同値性)">
                <p><InlineMath math="C_*, D_*" /> を、自由アーベル群からなる、非負次数のチェイン複体とし、<InlineMath math="\iota : C_* \to D_*" /> を、ホモロジー群の同型を導く鎖写像とする。このとき、<InlineMath math="\iota" /> は、鎖ホモトピー同値である。特に、<InlineMath math="\mathrm{Hom}(\iota, G)" /> は、すべての <InlineMath math="G" /> に対し、コホモロジー群の同型を導く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像錐 <InlineMath math="M_n = C_{n-1} \oplus D_n" />（<InlineMath math="d(c, d') = (-\partial c, \iota c + \partial d')" />）をとる。ホモロジーの長完全系列と、<InlineMath math="\iota_*" /> が同型であることから、<InlineMath math="H_*(M) = 0" /> である。<InlineMath math="M_n" /> は自由アーベル群で、<InlineMath math="M_n / Z_n(M) \cong B_{n-1}(M)" /> は、自由アーベル群の部分群として自由なので、<InlineMath math="M_n = Z_n \oplus B'_{n-1}" /> と分解でき、<InlineMath math="Z_n = B_n" /> から、<InlineMath math="M" /> は、<InlineMath math="s : M_n \to M_{n+1}" /> で <InlineMath math="ds + sd = \mathrm{id}" /> を満たすものをもつ（可縮）。<InlineMath math="s" /> の成分から、<InlineMath math="\iota" /> のホモトピー逆写像が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、マイヤー＝ビートリス完全系列を、コホモロジーに移します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (コホモロジーのマイヤー＝ビートリス完全系列)">
                <p><InlineMath math="X = \mathrm{int}\, A \cup \mathrm{int}\, B" /> のとき、次の完全系列が存在する。</p>
                <BlockMath math="\begin{aligned} \cdots \to H^{n}(X; G) &\to H^n(A; G) \oplus H^n(B; G) \\ &\to H^n(A \cap B; G) \\ &\xrightarrow{\ \Delta\ } H^{n+1}(X; G) \to \cdots \end{aligned}" />
                <p>ここで、第2の写像は、制限の差 <InlineMath math="(a, b) \mapsto a|_{A \cap B} - b|_{A \cap B}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>短完全系列 <InlineMath math="0 \to C_*(A \cap B) \to C_*(A) \oplus C_*(B) \to C_*(A) + C_*(B) \to 0" /> は、各次数で分裂する（右端が自由アーベル群なので）。したがって、<InlineMath math="\mathrm{Hom}(-, G)" /> をとっても、短完全系列で、コホモロジーの長完全系列を与える（Theorem 3.3-2 と同様）。<InlineMath math="C_*(A) + C_*(B) \to C_*(X)" /> は、Proposition 3.5-1 により、ホモロジー群の同型を導くので、Lemma 6.2-1 により、<InlineMath math="H^n(C_*(A) + C_*(B); G) \cong H^n(X; G)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全系列を、具体的に使ってみます。</p>

            <ContentBox type="example" title="Example 6.2-3 (マイヤー＝ビートリス完全系列の応用)">
                <p>(1) 円周 <InlineMath math="S^1" /> を、2つの可縮な開弧 <InlineMath math="A, B" />（<InlineMath math="A \cap B" /> は2つの開弧）の和とする。<InlineMath math="H^0(A) \oplus H^0(B) = \mathbb{Z}^2 \to H^0(A \cap B) = \mathbb{Z}^2" /> は、<InlineMath math="(a, b) \mapsto (a - b, a - b)" /> で、像の階数は1、核の階数は1である。完全性から、<InlineMath math="H^1(S^1) \cong \mathrm{coker} \cong \mathbb{Z}" /> である。</p>
                <p>(2) 楔和 <InlineMath math="X \vee Y" />（基点が、可縮な開近傍をもつ）では、<InlineMath math="A = X \vee W" />、<InlineMath math="B = U \vee Y" /> として、<InlineMath math="A \cap B" /> が可縮であることから、<InlineMath math="n \ge 1" /> のとき、<InlineMath math="H^n(X \vee Y) \cong H^n(X) \oplus H^n(Y)" /> である（<InlineMath math="X, Y" /> が弧状連結のとき）。</p>
            </ContentBox>

            <p className="leading-relaxed">相対版についても、触れておきます。</p>

            <ContentBox type="remark" title="コホモロジーの完全系列">
                <p>同様に、対 <InlineMath math="(X, A)" /> に対しても、相対コホモロジー <InlineMath math="H^n(X, A; G)" /> と、長完全系列を定義できます（短完全系列 <InlineMath math="0 \to C_*(A) \to C_*(X) \to C_*(X, A) \to 0" /> が分裂することによります）。本書では、第7章までで、絶対コホモロジーだけを使うので、相対版は扱いません。ホモトピー不変性（Theorem 6.2-1）と、マイヤー＝ビートリス完全系列（Theorem 6.2-2）が、コホモロジーの計算の、2本の柱です。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続写像は、コホモロジー群の準同型 <InlineMath math="f^*" /> を、逆向きに導く。<InlineMath math="(gf)^* = f^* g^*" />（Definition 6.2-1、Proposition 6.2-1）。</li>
                    <li>ホモトピックな写像は、同じ <InlineMath math="f^*" /> を導く（Theorem 6.2-1）。</li>
                    <li>自由なチェイン複体のホモロジー同型は、鎖ホモトピー同値で、コホモロジーでも同型である（Lemma 6.2-1）。</li>
                    <li>コホモロジーのマイヤー＝ビートリス完全系列が成り立つ（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
