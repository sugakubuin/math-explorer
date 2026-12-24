import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH25 } from '../figures/Figures';

export default function CompactGroupRepresentationsPeterWeyl() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非可換な群では、指標（1 次元の表現）の数が足りず、フーリエ変換を定義するには、より一般の対象が必要になります。コンパクト群では、既約ユニタリ表現がその役割を担い、ピーター＝ワイルの定理が、フーリエ級数の完全性（円周群の場合）を一般化します。この節では、コンパクト群の表現を定義し、シューアの補題と直交関係を示し、ピーター＝ワイルの定理を証明します。</p>

            <p className="leading-relaxed">以下、<InlineMath math="G" /> は第二可算なコンパクト群とし、ハール測度は <InlineMath math="\mu(G) = 1" /> と正規化します。コンパクト群は、ユニモジュラー（Proposition 2.1-1）で、ハール測度は、左右の平行移動と <InlineMath math="x \mapsto x^{-1}" /> のどれに関しても不変です。積分を <InlineMath math="\displaystyle \int_G f(g)\, dg" /> と書きます。この節の議論は、コンパクト群一般に通用し、リー群の構造は使いません（リー群の表現論は、リー群とリー代数や表現論IIで扱われます）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユニタリ表現</h2>

            <ContentBox type="definition" title="Definition 2.5-1 (ユニタリ表現)">
                <p><InlineMath math="G" /> の<b>ユニタリ表現</b>（unitary representation）とは、ヒルベルト空間 <InlineMath math="V" /> と、群準同型 <InlineMath math="\pi : G \to U(V)" />（ユニタリ作用素の群）の組 <InlineMath math="(\pi, V)" /> で、すべての <InlineMath math="v \in V" /> について <InlineMath math="g \mapsto \pi(g)v" /> が連続であるものをいう。<InlineMath math="V" /> の閉部分空間 <InlineMath math="W" /> が、すべての <InlineMath math="\pi(g)" /> で不変であるとき<b>不変部分空間</b>という。<InlineMath math="V \ne 0" /> で、不変部分空間が <InlineMath math="0" /> と <InlineMath math="V" /> だけのとき、<InlineMath math="\pi" /> は<b>既約</b>であるという。2 つの表現 <InlineMath math="\pi" />、<InlineMath math="\sigma" /> が<b>同値</b>であるとは、ユニタリな <InlineMath math="T : V_\pi \to V_\sigma" /> で <InlineMath math="T\pi(g) = \sigma(g)T" /> となるものがあることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (自明表現と置換表現)">
                <p><InlineMath math="G = \mathbb{T}" /> の既約表現は、1 次元で、指標 <InlineMath math="\chi_m(\theta) = e^{im\theta}" /> である。対称群 <InlineMath math="S_3" />（有限群はコンパクト）は、3 つの文字の置換として <InlineMath math="\mathbb{C}^3" /> に作用する。この置換表現は、ベクトル <InlineMath math="(1, 1, 1)" /> の張る 1 次元部分空間（自明表現）と、その直交補空間 <InlineMath math="\{v : v_1 + v_2 + v_3 = 0\}" />（2 次元）に分かれる。2 次元の部分空間は、既約で、標準表現とよぶ。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>正三角形の対称性として見た <InlineMath math="S_3" />。3 本の線は、鏡映の軸で、回転は <InlineMath math="120" /> 度ごとにある。位数は <InlineMath math="3 + 3 = 6" /> である。</>}>
                <FigH25 />
            </Figure>

            <p className="leading-relaxed">既約表現どうしの間の写像について、次の補題が成り立ちます。</p>

            <ContentBox type="lemma" title="Lemma 2.5-1 (シューアの補題)">
                <p><InlineMath math="(\pi, V)" />、<InlineMath math="(\sigma, W)" /> を有限次元の既約ユニタリ表現とし、線形写像 <InlineMath math="A : V \to W" /> が <InlineMath math="A\pi(g) = \sigma(g)A" /> をすべての <InlineMath math="g" /> で満たすとする。このとき、<InlineMath math="A = 0" /> であるか、<InlineMath math="A" /> は同型である。特に <InlineMath math="\pi = \sigma" /> なら、<InlineMath math="A = c\,I" />（<InlineMath math="c \in \mathbb{C}" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\ker A" /> は <InlineMath math="\pi" /> の不変部分空間、<InlineMath math="\operatorname{im} A" /> は <InlineMath math="\sigma" /> の不変部分空間なので、既約性により、<InlineMath math="A = 0" /> か、<InlineMath math="\ker A = 0" /> かつ <InlineMath math="\operatorname{im} A = W" /> である。後者は、<InlineMath math="A" /> が同型であることをいう。<InlineMath math="\pi = \sigma" /> の場合、<InlineMath math="A" /> は、複素数体上の有限次元空間で、固有値 <InlineMath math="c" /> をもつ。<InlineMath math="A - cI" /> も、条件を満たし、核が <InlineMath math="0" /> でないので、<InlineMath math="A - cI = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 2.5-1（シューアの補題）の応用として、可換群の既約表現がすべて 1 次元であることを確かめます。</p>

            <ContentBox type="example" title="Example 2.5-2 (可換群の場合)">
                <p><InlineMath math="G" /> が可換なら、すべての既約な有限次元表現は 1 次元である。実際、<InlineMath math="\pi(h)" /> は、すべての <InlineMath math="\pi(g)" /> と可換な作用素なので、Lemma 2.5-1 により、スカラーであり、どの 1 次元部分空間も不変になるからである。<InlineMath math="S_3" /> は可換でなく、標準表現は 2 次元である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交関係</h2>

            <ContentBox type="theorem" title="Theorem 2.5-1 (行列要素の直交関係)">
                <p><InlineMath math="\pi" />、<InlineMath math="\sigma" /> を、有限次元既約ユニタリ表現とし、正規直交基底に関する行列を <InlineMath math="\pi(g) = (\pi_{ij}(g))" /> とする。<InlineMath math="d_\pi = \dim V_\pi" /> とおく。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\pi" /> と <InlineMath math="\sigma" /> が同値でなければ、<InlineMath math="\displaystyle \int_G \sigma_{il}(g)\, \overline{\pi_{kj}(g)}\, dg = 0" /> である。</li>
                    <li><InlineMath math="\displaystyle \int_G \pi_{il}(g)\, \overline{\pi_{kj}(g)}\, dg = \frac{1}{d_\pi}\, \delta_{ik}\delta_{lj}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列 <InlineMath math="B" />（<InlineMath math="d_\sigma \times d_\pi" />）に対して、<InlineMath math="\displaystyle A = \displaystyle \int_G \sigma(g) B\, \pi(g)^{-1}\, dg" /> とおく。ハール測度の不変性により、<InlineMath math="\sigma(h)A\pi(h)^{-1} = A" /> で、<InlineMath math="A" /> は絡作用素（<InlineMath math="A\pi(h) = \sigma(h)A" />）である。<InlineMath math="\pi(g)^{-1} = \pi(g)^*" /> から、<InlineMath math="\displaystyle A_{ik} = \displaystyle \sum_{l, j} \int \sigma_{il}\, B_{lj}\, \overline{\pi_{kj}}\, dg" /> である。</p>
                <p className="mt-2"><InlineMath math="\pi" />、<InlineMath math="\sigma" /> が同値でないとき、Lemma 2.5-1 から <InlineMath math="A = 0" /> で、<InlineMath math="B" /> を行列単位 <InlineMath math="E_{lj}" /> にとれば、第 1 式を得る。<InlineMath math="\sigma = \pi" /> のとき、<InlineMath math="A = cI" /> で、<InlineMath math="\operatorname{tr} A = \operatorname{tr} B" />（<InlineMath math="\operatorname{tr}(\pi B \pi^{-1}) = \operatorname{tr} B" /> による）から <InlineMath math="c = \operatorname{tr} B/d_\pi" /> である。<InlineMath math="B = E_{lj}" /> では <InlineMath math="c = \delta_{lj}/d_\pi" /> なので、<InlineMath math="A_{ik} = \delta_{ik}\delta_{lj}/d_\pi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.5-1 の直交関係を、最小の非可換群である <InlineMath math="S_3" /> の指標で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.5-3 (<InlineMath math="S_3" /> の指標の直交関係)</span>}>
                <p><InlineMath math="S_3" /> の共役類は、単位元（1 個）、互換（3 個）、3 次の巡回置換（2 個）である。3 つの既約表現の指標は、自明表現 <InlineMath math="(1, 1, 1)" />、符号表現 <InlineMath math="(1, -1, 1)" />、標準表現 <InlineMath math="(2, 0, -1)" /> である。標準表現と自身の内積は、<InlineMath math="\dfrac{1}{6}(1 \cdot 4 + 3 \cdot 0 + 2 \cdot 1) = 1" />、標準表現と自明表現の内積は <InlineMath math="\dfrac{1}{6}(1 \cdot 2 + 3 \cdot 0 + 2 \cdot (-1)) = 0" /> で、直交関係が成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピーター＝ワイルの定理</h2>

            <ContentBox type="theorem" title="Theorem 2.5-2 (ピーター＝ワイルの定理)">
                <p><InlineMath math="G" /> を第二可算なコンパクト群とする。<InlineMath math="G" /> の既約ユニタリ表現は、すべて有限次元である。同値類の代表 <InlineMath math="\pi" /> ごとに、正規直交基底を選ぶと、関数 <InlineMath math="\sqrt{d_\pi}\, \pi_{ij}" />（<InlineMath math="1 \le i, j \le d_\pi" />）の全体は、<InlineMath math="L^2(G)" /> の正規直交基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規直交性は、Theorem 2.5-1 である。完全性を示す。<InlineMath math="f \in C(G)" /> で <InlineMath math="f(x^{-1}) = \overline{f(x)}" /> を満たすものに対し、<InlineMath math="T_f h = f * h" />（<InlineMath math="h \in L^2" />）とおく。<InlineMath math="T_f" /> は、連続な核をもつ積分作用素で、ヒルベルト＝シュミット型なので、コンパクトな自己共役作用素である（4-1 関数解析 §9.3）。<InlineMath math="T_f" /> は、左平行移動 <InlineMath math="L_z h(x) = h(z^{-1}x)" /> と可換である。</p>
                <p className="mt-2"><InlineMath math="W" /> を、有限次元の左不変部分空間すべての和の閉包の直交補空間とし、<InlineMath math="W \ne 0" /> と仮定する。<InlineMath math="W" /> は <InlineMath math="L" /> で不変である。<InlineMath math="h \in W" />、<InlineMath math="h \ne 0" /> に対し、<InlineMath math="G" /> の近似単位元 <InlineMath math="u_k" />（実数値で <InlineMath math="u_k(x^{-1}) = u_k(x)" /> をみたすものがとれる）をとると、Theorem 2.2-2 と同じ議論（非可換でも、<InlineMath math="f * h(x) = \displaystyle \int f(y)h(y^{-1}x)\, dy" /> で成り立つ）により <InlineMath math="T_{u_k}h \to h" /> で、ある <InlineMath math="k" /> について <InlineMath math="T = T_{u_k}" /> は、<InlineMath math="W" /> 上で零でない。<InlineMath math="T|_W" /> は、零でないコンパクトな自己共役作用素で、零でない固有値 <InlineMath math="\lambda" /> をもち、その固有空間は、有限次元で、<InlineMath math="T" /> と <InlineMath math="L" /> の可換性から左不変である。これは、<InlineMath math="W" /> の定義に矛盾する。</p>
                <p className="mt-2">よって、有限次元の左不変部分空間の和は、<InlineMath math="L^2(G)" /> で稠密である。有限次元不変部分空間 <InlineMath math="E" /> は、既約な部分空間の直和に分かれ、既約な <InlineMath math="E" /> の元 <InlineMath math="f" /> は連続（固有関数が連続な核との畳み込みで得られる）で、正規直交基底 <InlineMath math="e_i" /> に関する行列 <InlineMath math="\pi_{ij}(g) = \langle L_g e_j, e_i \rangle" /> を使って、<InlineMath math="\displaystyle f(g^{-1}) = (L_g f)(e) = \displaystyle \sum_i \langle L_g f, e_i \rangle\, e_i(e)" /> と、行列要素の 1 次結合で書ける。これで、行列要素の張る空間が稠密であることが示された。最後の主張（概略）：任意の既約ユニタリ表現 <InlineMath math="\sigma" /> が有限次元であることは、<InlineMath math="\sigma" /> の行列要素 <InlineMath math="\langle \sigma(g) v, w \rangle" /> の張る <InlineMath math="L^2(G)" /> の部分空間に、同じ議論を適用して、<InlineMath math="\sigma" /> が有限次元の既約表現に埋め込まれることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.5-2（ピーター＝ワイルの定理）が、円周群では、フーリエ級数の完全性という見慣れた事実に戻ることを確かめます。</p>

            <ContentBox type="example" title="Example 2.5-4 (円周群ではフーリエ級数の完全性)">
                <p><InlineMath math="G = \mathbb{T}" />（ハール測度 <InlineMath math="d\theta/(2\pi)" />）では、既約表現は、<InlineMath math="\chi_m(\theta) = e^{im\theta}" />（<InlineMath math="m \in \mathbb{Z}" />）で、行列要素は指標そのものである。Theorem 2.5-2 は、<InlineMath math="\{e^{im\theta}\}" /> が <InlineMath math="L^2(\mathbb{T})" /> の正規直交基底であることを述べており、これは、フーリエ級数の完全性である。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.5-2 の直接の帰結として、有限群の既約表現の次元について、次の関係が得られます。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (有限群の既約表現の次元)">
                <p><InlineMath math="G" /> が有限群のとき、同値類の代表 <InlineMath math="\pi" /> について、次が成り立つ。</p>
                <BlockMath math="\sum_{\pi} d_\pi^2 = |G|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L^2(G)" /> の次元は <InlineMath math="|G|" /> で、Theorem 2.5-2 の正規直交基底の個数は <InlineMath math="\displaystyle \sum_\pi d_\pi^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 2.5-1 の等式を、<InlineMath math="S_3" /> の 3 つの既約表現の次元で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.5-5 (<InlineMath math="S_3" /> の既約表現)</span>}>
                <p><InlineMath math="S_3" /> の既約表現は、自明表現（<InlineMath math="d = 1" />）、符号表現（<InlineMath math="d = 1" />）、標準表現（<InlineMath math="d = 2" />）の 3 つで、<InlineMath math="1^2 + 1^2 + 2^2 = 6 = |S_3|" /> である。標準表現の行列要素が、基底の 4 つ（<InlineMath math="\sqrt{2}\,\pi_{ij}" />）、1 次元の 2 つで、合計 6 個が、<InlineMath math="L^2(S_3)" /> の正規直交基底になる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ここで証明した定理が、コンパクトリー群の表現論とどうつながるかを述べます。</p>

            <ContentBox type="remark" title="一般のコンパクト群とリー群">
                <p>ピーター＝ワイルの定理は、コンパクト群の表現論の出発点です。コンパクトなリー群（<InlineMath math="SU(n)" /> など）では、既約表現が、最高ウェイトで分類され、指標がワイルの指標公式で書けます。これらは、リー群とリー代数や表現論IIで扱われます。ここで証明した定理は、位相群の構造だけを使うので、<InlineMath math="p" /> 進整数環の加法群や、無限個の円周の積のようなコンパクト群にも、そのまま適用できます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、非可換なコンパクト群で、フーリエ級数の完全性が一般化されることを確かめました。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト群のユニタリ表現と既約性、同値の定義を導入した（Definition 2.5-1）。</li>
                    <li>シューアの補題と、行列要素の直交関係が成り立つ（Lemma 2.5-1、Theorem 2.5-1）。</li>
                    <li>ピーター＝ワイルの定理：既約表現は有限次元で、行列要素が <InlineMath math="L^2(G)" /> の正規直交基底になる（Theorem 2.5-2）。</li>
                    <li>有限群では <InlineMath math="\sum d_\pi^2 = |G|" /> である（Corollary 2.5-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
