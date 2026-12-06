import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SemisimpleRingsWedderburn() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                環 <InlineMath math="R" /> 自身を左 <InlineMath math="R" />-加群とみたものが半単純であるとき、<InlineMath math="R" /> を半単純環といいます。この節では、半単純環上の加群がすべて半単純になることを示し、半単純環が斜体上の行列環の直積として完全に分類されるというアルティン＝ウェダーバーンの定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半単純環</h2>

            <p className="leading-relaxed">
                <InlineMath math="R" /> を左からの積で <InlineMath math="R" />-加群とみたものを<b>左正則加群</b>といいます。その部分加群は左イデアルです。
            </p>

            <ContentBox type="definition" title="Definition 12.2-1 (半単純環)">
                <p>左正則加群 <InlineMath math="R" /> が半単純加群であるとき、すなわち <InlineMath math="R" /> が極小左イデアル（<InlineMath math="0" /> でない左イデアルで、<InlineMath math="0" /> と自分自身以外の左イデアルを含まないもの）の直和であるとき、<InlineMath math="R" /> を<b>半単純環</b>（semisimple ring）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 12.2-1 (斜体上の行列環 <InlineMath math="M_n(D)" />)</span>}>
                <p><InlineMath math="D" /> を斜体とし、<InlineMath math="M_n(D)" /> の第 <InlineMath math="j" /> 列以外の成分が <InlineMath math="0" /> である行列全体を <InlineMath math="L_j" /> とする。<InlineMath math="X \in M_n(D)" />、<InlineMath math="Y \in L_j" /> なら <InlineMath math="XY \in L_j" /> なので、<InlineMath math="L_j" /> は左イデアルであり、行列を列に分けることで</p>
                <BlockMath math="M_n(D) = L_1 \oplus L_2 \oplus \cdots \oplus L_n" />
                <p>となる。<InlineMath math="L_j" /> は列ベクトルの空間 <InlineMath math="D^n" /> と <InlineMath math="M_n(D)" />-加群として同型である。<InlineMath math="0" /> でない <InlineMath math="v \in D^n" /> の成分 <InlineMath math="v_j \neq 0" /> をとると、任意の <InlineMath math="w" /> に対し <InlineMath math="X = w v_j^{-1} e_j^{\mathsf{T}}" /> は <InlineMath math="Xv = w v_j^{-1} v_j = w" /> を満たすので、Example 12.1-1 (2) と同様に <InlineMath math="D^n" /> は単純である。よって <InlineMath math="M_n(D)" /> は半単純環である。<InlineMath math="n = 1" /> とすると、斜体自身も半単純環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                半単純環の上では、加群の理論はベクトル空間の理論と同じくらい単純になります。
            </p>

            <ContentBox type="proposition" title="Proposition 12.2-1 (半単純環上の加群)">
                <p><InlineMath math="R" /> が半単純環ならば、すべての左 <InlineMath math="R" />-加群は半単純である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> を <InlineMath math="R" />-加群とする。Proposition 10.3-2 より、自由加群 <InlineMath math="F = R^{(\Lambda)}" /> からの全射 <InlineMath math="\pi : F \to M" /> がある。<InlineMath math="F" /> は <InlineMath math="R" /> の写しの和であり、各写しは単純加群の和なので、<InlineMath math="F" /> は単純部分加群 <InlineMath math="S_i" /> の和である。単純加群 <InlineMath math="S" /> の準同型による像は <InlineMath math="S/\ker" /> と同型で、<InlineMath math="\ker" /> は <InlineMath math="0" /> か <InlineMath math="S" /> なので、像は <InlineMath math="0" /> か単純加群である。よって <InlineMath math="\displaystyle M = \pi(F) = \sum_i \pi(S_i)" /> は単純部分加群の和であり、Theorem 12.1-1 より半単純である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可換環の例で確かめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 12.2-2 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" />-加群)</span>}>
                <p><InlineMath math="R = \mathbb{Z}/6\mathbb{Z}" /> は <InlineMath math="R = (\bar{3}) \oplus (\bar{2})" /> で、各成分は位数 <InlineMath math="2, 3" /> なので極小イデアルであり、<InlineMath math="R" /> は半単純環である。<InlineMath math="e_1 = \bar{3}" />、<InlineMath math="e_2 = \bar{4}" /> とおくと <InlineMath math="e_1^2 = e_1" />、<InlineMath math="e_2^2 = e_2" />、<InlineMath math="e_1 e_2 = 0" />、<InlineMath math="e_1 + e_2 = 1" /> である。任意の <InlineMath math="R" />-加群 <InlineMath math="M" /> は <InlineMath math="M = e_1 M \oplus e_2 M" /> と分かれ、<InlineMath math="e_1 M" /> は <InlineMath math="2" /> で消えるので <InlineMath math="\mathbb{F}_2" />-ベクトル空間、<InlineMath math="e_2 M" /> は <InlineMath math="\mathbb{F}_3" />-ベクトル空間である。ベクトル空間は 1 次元部分空間の直和なので、<InlineMath math="M" /> は確かに半単純である。たとえば <InlineMath math="\mathbb{Z}/6\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}" /> は <InlineMath math="(\mathbb{Z}/2)^2 \oplus \mathbb{Z}/3" /> と単純加群に分解する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アルティン＝ウェダーバーンの定理</h2>

            <p className="leading-relaxed">
                環 <InlineMath math="R" /> の積の順序を逆にした環 <InlineMath math="a * b = ba" /> を<b>反転環</b>といい <InlineMath math="R^{\mathrm{op}}" /> と書きます。構造定理の証明では、環を加群の自己準同型環として復元します。
            </p>

            <ContentBox type="lemma" title="Lemma 12.2-1 (自己準同型環の計算)">
                <p>(1) 左正則加群 <InlineMath math="R" /> について <InlineMath math="\mathrm{End}_R(R) \cong R^{\mathrm{op}}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="R" />-加群 <InlineMath math="L" /> について <InlineMath math="\mathrm{End}_R(L^n) \cong M_n(\mathrm{End}_R(L))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a \in R" /> に対し右からの積 <InlineMath math="\rho_a(r) = ra" /> は <InlineMath math="\rho_a(sr) = s\rho_a(r)" /> を満たす準同型である。逆に準同型 <InlineMath math="\varphi" /> は <InlineMath math="\varphi(r) = \varphi(r \cdot 1) = r\varphi(1)" /> より <InlineMath math="\varphi = \rho_{\varphi(1)}" /> である。よって <InlineMath math="a \mapsto \rho_a" /> は全単射で、和を保ち、<InlineMath math="\rho_a \circ \rho_b(r) = rba = \rho_{ba}(r)" /> なので、<InlineMath math="R^{\mathrm{op}}" /> から <InlineMath math="\mathrm{End}_R(R)" /> への環同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\iota_j : L \to L^n" /> を第 <InlineMath math="j" /> 成分への埋め込み、<InlineMath math="p_i : L^n \to L" /> を第 <InlineMath math="i" /> 成分への射影とすると、<InlineMath math="\displaystyle \sum_k \iota_k p_k = \mathrm{id}" /> である。<InlineMath math="\varphi \in \mathrm{End}_R(L^n)" /> に行列 <InlineMath math="(\varphi_{ij})" />、<InlineMath math="\varphi_{ij} = p_i \varphi \iota_j \in \mathrm{End}_R(L)" /> を対応させると</p>
                <BlockMath math="(\varphi\psi)_{ij} = p_i \varphi \Big(\sum_k \iota_k p_k\Big) \psi \iota_j = \sum_k \varphi_{ik}\psi_{kj}" />
                <p>なので、合成は行列の積に対応する。逆に行列 <InlineMath math="(f_{ij})" /> から <InlineMath math="\displaystyle (x_j) \mapsto (\sum_j f_{ij}(x_j))_i" /> で準同型が得られ、2 つの対応は互いに逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以上の準備のもとで、半単純環の構造定理を証明します。Example 12.2-1 と直積をとる操作から、斜体上の行列環の有限直積は半単純環であり、定理はその逆を主張します。
            </p>

            <ContentBox type="theorem" title="Theorem 12.2-1 (アルティン＝ウェダーバーンの定理)">
                <p>半単純環 <InlineMath math="R" /> は、斜体 <InlineMath math="D_1, \ldots, D_s" /> と正の整数 <InlineMath math="n_1, \ldots, n_s" /> によって</p>
                <BlockMath math="R \cong M_{n_1}(D_1) \times \cdots \times M_{n_s}(D_s)" />
                <p>と表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle R = \bigoplus_{i \in I} S_i" />（<InlineMath math="S_i" /> は極小左イデアル）とする。<InlineMath math="1 \in R" /> は有限個の <InlineMath math="S_i" /> の元の和なので、ある有限集合 <InlineMath math="I_0" /> について <InlineMath math="\displaystyle R = R \cdot 1 \subset \bigoplus_{i \in I_0} S_i" /> となり、直和の一意性から <InlineMath math="I = I_0" /> は有限である。<InlineMath math="S_i" /> を同型類ごとにまとめ、互いに同型でない単純加群 <InlineMath math="L_1, \ldots, L_s" /> によって</p>
                <BlockMath math="R \cong L_1^{n_1} \oplus \cdots \oplus L_s^{n_s}" />
                <p>と書く。<InlineMath math="E_l = \mathrm{End}_R(L_l)" /> はシューアの補題（Lemma 12.1-1）より斜体である。<InlineMath math="l \neq l'" /> なら、同じ補題より <InlineMath math="L_l" /> から <InlineMath math="L_{l'}" /> への準同型は <InlineMath math="0" /> なので、Lemma 12.2-1 (2) と同様に成分ごとに準同型を表すと、右辺の自己準同型は各 <InlineMath math="L_l^{n_l}" /> を保つ「ブロック対角」なものに限られる。よって Lemma 12.2-1 より</p>
                <BlockMath math="R^{\mathrm{op}} \cong \mathrm{End}_R(R) \cong \prod_{l=1}^{s} M_{n_l}(E_l)" />
                <p>である。両辺の反転環をとると、転置 <InlineMath math="X \mapsto X^{\mathsf{T}}" /> が同型 <InlineMath math="M_n(E)^{\mathrm{op}} \cong M_n(E^{\mathrm{op}})" /> を与えるので、<InlineMath math="\displaystyle R \cong \prod_l M_{n_l}(E_l^{\mathrm{op}})" /> である。斜体の反転環は斜体なので、<InlineMath math="D_l = E_l^{\mathrm{op}}" /> とおけばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可換な半単純環では、行列環はすべて 1 次となり、体の直積になります。
            </p>

            <ContentBox type="example" title={<span>Example 12.2-3 (<InlineMath math="\mathbb{Q}[x]/(x^3 - 1)" />)</span>}>
                <p><InlineMath math="x^3 - 1 = (x - 1)(x^2 + x + 1)" /> で、<InlineMath math="x^2 + x + 1" /> は有理数の根をもたない 2 次式なので <InlineMath math="\mathbb{Q}[x]" /> で既約であり、<InlineMath math="x - 1" /> と互いに素である。中国剰余定理（Theorem 2.6-2）より</p>
                <BlockMath math="\mathbb{Q}[x]/(x^3 - 1) \cong \mathbb{Q} \times \mathbb{Q}(\omega)" />
                <p>である。ここで <InlineMath math="\mathbb{Q}[x]/(x - 1) \cong \mathbb{Q}" />、<InlineMath math="\mathbb{Q}[x]/(x^2 + x + 1) \cong \mathbb{Q}(\omega)" />（<InlineMath math="\omega" /> は 1 の原始 3 乗根）は体である。体の直積は Example 12.2-1 の <InlineMath math="n = 1" /> の場合の直積なので、これは半単純環であり、アルティン＝ウェダーバーン分解の具体例になっている。<InlineMath math="\mathbb{Q}[x]/(x^3 - 1)" /> は巡回群 <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> の群環 <InlineMath math="\mathbb{Q}[\mathbb{Z}/3\mathbb{Z}]" /> とも同型である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 12.2-4 (<InlineMath math="\mathbb{C}[S_3]" /> の分解の次元)</span>}>
                <p>§12.5 で、対称群 <InlineMath math="S_3" /> の群環 <InlineMath math="\mathbb{C}[S_3]" />（<InlineMath math="\mathbb{C}" /> 上 6 次元）が半単純環で、斜体の部分がすべて <InlineMath math="\mathbb{C}" /> になることを示す。すると <InlineMath math="\displaystyle \mathbb{C}[S_3] \cong \prod_i M_{n_i}(\mathbb{C})" /> で、次元を比べて <InlineMath math="\displaystyle \sum_i n_i^2 = 6" /> である。<InlineMath math="\mathbb{C}[S_3]" /> は非可換なので <InlineMath math="n_i \geq 2" /> となる <InlineMath math="i" /> がある。<InlineMath math="n_i^2 \leq 6" /> より <InlineMath math="n_i = 2" /> であり、<InlineMath math="4 + 4 > 6" /> なのでそのような <InlineMath math="i" /> は 1 個だけである。残りの <InlineMath math="n_j" /> は <InlineMath math="1" /> で、その個数は <InlineMath math="6 - 4 = 2" /> なので</p>
                <BlockMath math="\mathbb{C}[S_3] \cong \mathbb{C} \times \mathbb{C} \times M_2(\mathbb{C})" />
                <p>となる。次元は <InlineMath math="1 + 1 + 4 = 6" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定理には、歴史的に 2 段階の発展がありました。
            </p>

            <ContentBox type="remark" title="ウェダーバーンとアルティン">
                <p>ウェダーバーンは 1907 年に、体上の有限次元多元環について、半単純なものは斜体上の行列環の直積になることを証明しました。アルティンは 1927 年に、有限次元性の仮定を左イデアルの降鎖条件（アルティン性）に置き換えて定理を一般化しました。実際、半単純環は有限個の単純加群の直和なので、左イデアルについて昇鎖条件と降鎖条件の両方を満たします。分解に現れる <InlineMath math="n_l" /> と <InlineMath math="D_l" />（同型を除く）は <InlineMath math="R" /> から一意に定まることも知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§12.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>左正則加群が半単純な環を半単純環という。斜体上の行列環 <InlineMath math="M_n(D)" /> は半単純環である。</li>
                    <li>半単純環上の加群はすべて半単純である。</li>
                    <li><InlineMath math="\mathrm{End}_R(R) \cong R^{\mathrm{op}}" />、<InlineMath math="\mathrm{End}_R(L^n) \cong M_n(\mathrm{End}_R(L))" /> とシューアの補題から、アルティン＝ウェダーバーンの定理が従う。</li>
                    <li>アルティン＝ウェダーバーンの定理：半単純環は斜体上の行列環の有限直積と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
