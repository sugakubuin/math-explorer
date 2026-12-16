import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function ExamplesOfGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1 で群を定義しました。抽象的な定義を使いこなすには、具体例を手元にたくさん持っておくことが大切です。本節では、数の加法群と乗法群、剰余類から作られる群、行列の群、置換の群、そして既存の群から新しい群を作る直積を紹介します。ここで挙げた例は、以後の章でくり返し使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数の加法群と乗法群</h2>

            <p>
                もっとも身近な群は、数の足し算が作る群です。
            </p>

            <ContentBox type="example" title="Example 1.2-1 (数の加法群)">
                <p><InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" /> はいずれも加法について群である。数の加法は結合的で、<InlineMath math="0" /> が単位元、<InlineMath math="a" /> の逆元は <InlineMath math="-a" /> である。たとえば <InlineMath math="\mathbb{Q}" /> では <InlineMath math="\frac{2}{3}" /> の逆元は <InlineMath math="-\frac{2}{3}" /> であり、<InlineMath math="\frac{2}{3} + \left(-\frac{2}{3}\right) = 0" /> となる。これらをそれぞれ整数加法群、有理数加法群などと呼ぶ。</p>

            </ContentBox>

            <p>
                掛け算で群を作るには、逆数をもたない <InlineMath math="0" /> を除く必要があります。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (数の乗法群)">
                <p><InlineMath math="0" /> でない有理数・実数・複素数の全体を、それぞれ</p>
                <BlockMath math="\mathbb{Q}^{\times} = \mathbb{Q} \setminus \{0\}, \quad \mathbb{R}^{\times} = \mathbb{R} \setminus \{0\}, \quad \mathbb{C}^{\times} = \mathbb{C} \setminus \{0\}" />
                <p className="mt-2">と書き、乗法について考えたものを<b>乗法群（multiplicative group）</b>という。記号 <InlineMath math="\mathbb{Q}^{*}" />、<InlineMath math="\mathbb{R}^{*}" />、<InlineMath math="\mathbb{C}^{*}" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (乗法群の公理の確認)">
                <p>(1) <InlineMath math="\mathbb{Q}^{\times}" /> が群であることを確かめる。<InlineMath math="a, b \neq 0" /> なら <InlineMath math="ab \neq 0" /> なので、乗法は <InlineMath math="\mathbb{Q}^{\times}" /> 上の二項演算である。結合律は有理数の乗法から従う。<InlineMath math="1" /> が単位元であり、<InlineMath math="a \neq 0" /> の逆元は <InlineMath math="1/a \in \mathbb{Q}^{\times}" /> である。<InlineMath math="\mathbb{R}^{\times}" />、<InlineMath math="\mathbb{C}^{\times}" /> も同じ議論で群になる。</p>
                <p className="mt-2">(2) 正の有理数全体 <InlineMath math="\mathbb{Q}_{>0}" /> も乗法について群である。正の数の積と逆数は正だからである。正の実数全体 <InlineMath math="\mathbb{R}_{>0}" /> も同様である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z} \setminus \{0\}" /> は乗法について群ではない。<InlineMath math="2" /> の逆数 <InlineMath math="1/2" /> が整数でないからである。</p>

            </ContentBox>

            <p>
                乗法群の中には、有限個の元からなる群も含まれています。複素数の <InlineMath math="1" /> の累乗根がその代表例です。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (1 の累乗根の群)">
                <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="1" /> の <InlineMath math="n" /> 乗根全体</p>
                <BlockMath math="\mu_n = \{z \in \mathbb{C} \mid z^n = 1\} = \{e^{2\pi i k/n} \mid k = 0, 1, \ldots, n - 1\}" />
                <p className="mt-2">は乗法について位数 <InlineMath math="n" /> の群である。実際、<InlineMath math="z^n = w^n = 1" /> なら <InlineMath math="(zw)^n = z^n w^n = 1" /> であり、<InlineMath math="(1/z)^n = 1/z^n = 1" /> である。<InlineMath math="n = 4" /> のとき <InlineMath math="\mu_4 = \{1, i, -1, -i\}" /> で、演算表（行の元に列の元を掛けた結果を並べた表）は次のとおりである。</p>
                <BlockMath math="\begin{array}{c|cccc} \times & 1 & i & -1 & -i \\ \hline 1 & 1 & i & -1 & -i \\ i & i & -1 & -i & 1 \\ -1 & -1 & -i & 1 & i \\ -i & -i & 1 & i & -1 \end{array}" />

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類のなす群</h2>

            <p>
                整数論では、<InlineMath math="n" /> を法とする剰余類全体 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に加法と乗法を定めました。加法だけに注目すると、これは有限群の重要な例になります。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (剰余類の加法群)">
                <p><InlineMath math="n" /> を正の整数とする。<InlineMath math="\mathbb{Z}/n\mathbb{Z} = \{\overline{0}, \overline{1}, \ldots, \overline{n-1}\}" /> は加法 <InlineMath math="\overline{a} + \overline{b} = \overline{a + b}" /> について位数 <InlineMath math="n" /> の群である。加法が代表の選び方によらないこと（well-defined であること）は合同式の基本性質である。結合律は整数の加法から従い、<InlineMath math="\overline{0}" /> が単位元、<InlineMath math="\overline{a}" /> の逆元は <InlineMath math="\overline{-a}" /> である。<InlineMath math="n = 4" /> の演算表は次のとおりである。</p>
                <BlockMath math="\begin{array}{c|cccc} + & \overline{0} & \overline{1} & \overline{2} & \overline{3} \\ \hline \overline{0} & \overline{0} & \overline{1} & \overline{2} & \overline{3} \\ \overline{1} & \overline{1} & \overline{2} & \overline{3} & \overline{0} \\ \overline{2} & \overline{2} & \overline{3} & \overline{0} & \overline{1} \\ \overline{3} & \overline{3} & \overline{0} & \overline{1} & \overline{2} \end{array}" />

            </ContentBox>

            <p>
                この演算表は、Example 1.2-3 の <InlineMath math="\mu_4" /> の表で <InlineMath math="1, i, -1, -i" /> を <InlineMath math="\overline{0}, \overline{1}, \overline{2}, \overline{3}" /> に置き換えたものと一致しています。見かけの違う群が同じ構造をもつというこの現象は、§5.3 で同型として定式化します。
            </p>

            <p>
                次に乗法を考えます。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> 全体は乗法で群になりませんが、逆元をもつ類だけを集めると群が得られます。整数論でよく知られているように、<InlineMath math="\overline{a}" /> が乗法の逆元をもつのは <InlineMath math="\gcd(a, n) = 1" /> のときです。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (既約剰余類群)">
                <p><InlineMath math="n" /> と互いに素な整数の剰余類全体</p>
                <BlockMath math="(\mathbb{Z}/n\mathbb{Z})^{\times} = \{\overline{a} \in \mathbb{Z}/n\mathbb{Z} \mid \gcd(a, n) = 1\}" />
                <p className="mt-2">に剰余類の乗法を考えたものを、<InlineMath math="n" /> を法とする<b>既約剰余類群（group of units modulo n）</b>という。記号 <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{*}" /> も使われる。元の個数はオイラーの <InlineMath math="\phi" /> 関数の値 <InlineMath math="\phi(n)" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-5 (<InlineMath math="n = 8" /> の既約剰余類群)</span>}>
                <p><InlineMath math="8" /> と互いに素な <InlineMath math="1" /> 以上 <InlineMath math="7" /> 以下の整数は <InlineMath math="1, 3, 5, 7" /> なので、<InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times} = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}" /> であり、<InlineMath math="\phi(8) = 4" /> と一致する。<InlineMath math="3 \cdot 5 = 15 \equiv 7" />、<InlineMath math="3 \cdot 7 = 21 \equiv 5" />、<InlineMath math="5 \cdot 7 = 35 \equiv 3" /> などから、演算表は次のようになる。</p>
                <BlockMath math="\begin{array}{c|cccc} \times & \overline{1} & \overline{3} & \overline{5} & \overline{7} \\ \hline \overline{1} & \overline{1} & \overline{3} & \overline{5} & \overline{7} \\ \overline{3} & \overline{3} & \overline{1} & \overline{7} & \overline{5} \\ \overline{5} & \overline{5} & \overline{7} & \overline{1} & \overline{3} \\ \overline{7} & \overline{7} & \overline{5} & \overline{3} & \overline{1} \end{array}" />
                <p className="mt-2">対角線がすべて <InlineMath math="\overline{1}" /> であり、各元の 2 乗が <InlineMath math="\overline{1}" /> になる。たとえば <InlineMath math="7^2 = 49 = 6 \cdot 8 + 1" /> である。</p>

            </ContentBox>

            <p>
                この表が群の演算表になっていることは、次の命題で一般に保証されます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (既約剰余類群は群をなす)">
                <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> は剰余類の乗法について群をなす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、条件 <InlineMath math="\gcd(a, n) = 1" /> は代表の選び方によらない。<InlineMath math="a' = a + kn" /> なら、<InlineMath math="a'" /> と <InlineMath math="n" /> の公約数は <InlineMath math="a = a' - kn" /> も割り切り、逆も同様なので <InlineMath math="\gcd(a', n) = \gcd(a, n)" /> である。</p>
                <p className="mt-2">演算で閉じていること：<InlineMath math="\gcd(a, n) = \gcd(b, n) = 1" /> なら <InlineMath math="\gcd(ab, n) = 1" /> である（整数論の互いに素な整数の性質）。よって <InlineMath math="\overline{a}\,\overline{b} = \overline{ab} \in (\mathbb{Z}/n\mathbb{Z})^{\times}" /> である。</p>
                <p className="mt-2">結合律：<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の乗法は結合的である（整数論）。</p>
                <p className="mt-2">単位元：<InlineMath math="\gcd(1, n) = 1" /> より <InlineMath math="\overline{1} \in (\mathbb{Z}/n\mathbb{Z})^{\times}" /> であり、これが単位元である。</p>
                <p className="mt-2">逆元：<InlineMath math="\gcd(a, n) = 1" /> なら、ベズーの等式により <InlineMath math="ax + ny = 1" /> となる整数 <InlineMath math="x, y" /> がある。このとき <InlineMath math="\overline{a}\,\overline{x} = \overline{1 - ny} = \overline{1}" /> である。さらに <InlineMath math="x" /> と <InlineMath math="n" /> の公約数は <InlineMath math="ax + ny = 1" /> を割り切るので <InlineMath math="\gcd(x, n) = 1" />、すなわち <InlineMath math="\overline{x} \in (\mathbb{Z}/n\mathbb{Z})^{\times}" /> であり、<InlineMath math="\overline{x}" /> が <InlineMath math="\overline{a}" /> の逆元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般線形群と対称群</h2>

            <p>
                これまでの例はすべて、演算の順序を入れ替えても結果が変わりませんでした。ここからは、演算の順序が意味をもつ群を二つ紹介します。一つ目は行列の群です。行列式の性質は線形代数学の結果を使います。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (一般線形群)">
                <p><InlineMath math="n" /> 次実正方行列全体を <InlineMath math="M_n(\mathbb{R})" /> と書く。正則な（逆行列をもつ）行列全体</p>
                <BlockMath math="GL_n(\mathbb{R}) = \{A \in M_n(\mathbb{R}) \mid \det A \neq 0\}" />
                <p className="mt-2">に行列の積を考えたものを<b>一般線形群（general linear group）</b>という。記号 <InlineMath math="GL(n, \mathbb{R})" /> も使われる。成分を <InlineMath math="\mathbb{Q}" /> や <InlineMath math="\mathbb{C}" /> にとったもの <InlineMath math="GL_n(\mathbb{Q})" />、<InlineMath math="GL_n(\mathbb{C})" /> も同様に定める。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-6 (<InlineMath math="GL_2(\mathbb{R})" /> の公理と非可換性)</span>}>
                <p>(1) <InlineMath math="GL_2(\mathbb{R})" /> が群であることを確かめる。<InlineMath math="\det(AB) = \det A \det B" /> より、正則行列の積は正則である。行列の積は結合的で、単位行列 <InlineMath math="I" /> が単位元である。<InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> の逆元は</p>
                <BlockMath math="A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\det A^{-1} = 1/\det A \neq 0" /> なので <InlineMath math="A^{-1} \in GL_2(\mathbb{R})" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}" /> とすると</p>
                <BlockMath math="AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad BA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="AB \neq BA" /> である。</p>
                <p className="mt-2">(3) 2 次正方行列全体は積についてモノイドだが、群ではない。<InlineMath math="\det = 0" /> の行列は逆行列をもたないからである。</p>

            </ContentBox>

            <p>
                二つ目は、有限集合の並べ替えがなす群です。群論はもともと、方程式の解の並べ替えの研究から生まれました。
            </p>

            <ContentBox type="definition" title="Definition 1.2-4 (置換と対称群)">
                <p>集合 <InlineMath math="X" /> から <InlineMath math="X" /> への全単射を <InlineMath math="X" /> の<b>置換（permutation）</b>といい、置換全体を <InlineMath math="S_X" /> と書く。二つの置換 <InlineMath math="\sigma, \tau" /> の積を合成</p>
                <BlockMath math="\sigma\tau = \sigma \circ \tau, \qquad (\sigma\tau)(x) = \sigma(\tau(x))" />
                <p className="mt-2">で定める。すなわち <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施し、次に <InlineMath math="\sigma" /> を施す置換である。<InlineMath math="S_X" /> をこの積で考えたものを <InlineMath math="X" /> 上の<b>対称群（symmetric group）</b>という。<InlineMath math="X = \{1, 2, \ldots, n\}" /> のときは <InlineMath math="S_n" /> と書き、<InlineMath math="n" /> 次対称群という。記号 <InlineMath math="\mathfrak{S}_n" /> も使われる。<InlineMath math="\sigma \in S_n" /> は、各 <InlineMath math="i" /> の下に <InlineMath math="\sigma(i)" /> を書いた 2 行記法</p>
                <BlockMath math="\sigma = \begin{pmatrix} 1 & 2 & \cdots & n \\ \sigma(1) & \sigma(2) & \cdots & \sigma(n) \end{pmatrix}" />
                <p className="mt-2">で表す。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-7 (<InlineMath math="S_3" /> の元と積)</span>}>
                <p>(1) <InlineMath math="S_3" /> の元は、<InlineMath math="1, 2, 3" /> の行き先の並べ方の数だけあり、次の 6 個である。</p>
                <BlockMath math="\begin{pmatrix} 1 & 2 & 3 \\ 1 & 2 & 3 \end{pmatrix}, \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \end{pmatrix}, \begin{pmatrix} 1 & 2 & 3 \\ 3 & 2 & 1 \end{pmatrix}, \begin{pmatrix} 1 & 2 & 3 \\ 1 & 3 & 2 \end{pmatrix}, \begin{pmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{pmatrix}, \begin{pmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \end{pmatrix}" />
                <p className="mt-2">(2) <InlineMath math="\sigma = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \end{pmatrix}" />、<InlineMath math="\tau = \begin{pmatrix} 1 & 2 & 3 \\ 1 & 3 & 2 \end{pmatrix}" /> とする。<InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施すので、<InlineMath math="1 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1" /> となる。<InlineMath math="\tau\sigma" /> は <InlineMath math="\sigma" /> を先に施すので、<InlineMath math="1 \mapsto 2 \mapsto 3" />、<InlineMath math="2 \mapsto 1 \mapsto 1" />、<InlineMath math="3 \mapsto 3 \mapsto 2" /> となる。したがって</p>
                <BlockMath math="\sigma\tau = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{pmatrix}, \qquad \tau\sigma = \begin{pmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\sigma\tau \neq \tau\sigma" /> である。</p>

            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>正三角形の対称性。Example 1.2-7 の <InlineMath math="\sigma = (1\,2)" />、<InlineMath math="\tau = (2\,3)" /> は鏡映、<InlineMath math="\sigma\tau" /> は <InlineMath math="120^\circ" /> の回転にあたる。残りの鏡映は <InlineMath math="\sigma\tau\sigma = (1\,3)" /> である。</>}>
                <Fig1_2_1 />
            </Figure>

            <p>
                対称群が実際に群であることと、その位数を確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (対称群は群である)">
                <p>集合 <InlineMath math="X" /> について、<InlineMath math="S_X" /> は写像の合成について群である。また <InlineMath math="|S_n| = n!" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全単射の合成は全単射なので、合成は <InlineMath math="S_X" /> 上の二項演算である。写像の合成は結合的であり、恒等写像 <InlineMath math="\mathrm{id}_X" /> は全単射で <InlineMath math="\sigma \circ \mathrm{id}_X = \mathrm{id}_X \circ \sigma = \sigma" /> をみたす。全単射 <InlineMath math="\sigma" /> には逆写像 <InlineMath math="\sigma^{-1}" /> があり、これも全単射で <InlineMath math="\sigma \circ \sigma^{-1} = \sigma^{-1} \circ \sigma = \mathrm{id}_X" /> をみたす（以上は素朴集合論の結果）。よって <InlineMath math="S_X" /> は群である。</p>
                <p className="mt-2"><InlineMath math="\sigma \in S_n" /> を定めるには、<InlineMath math="\sigma(1)" /> を <InlineMath math="n" /> 通り、<InlineMath math="\sigma(2)" /> を <InlineMath math="\sigma(1)" /> 以外の <InlineMath math="n - 1" /> 通り、と順に選べばよい。<InlineMath math="\sigma(n)" /> は残りの 1 通りに決まり、こうして選んだ写像は単射なので全単射である。したがって <InlineMath math="|S_n| = n(n-1) \cdots 1 = n!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                2 行記法は情報が多すぎて、計算のたびに書くのは大変です。そこで、実際に動く文字だけを記録する簡潔な記法を導入します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-5 (巡回置換と互換)">
                <p>相異なる <InlineMath math="a_1, a_2, \ldots, a_k \in \{1, \ldots, n\}" /> について、</p>
                <BlockMath math="a_1 \mapsto a_2 \mapsto \cdots \mapsto a_k \mapsto a_1" />
                <p className="mt-2">と動かし、それ以外の文字を固定する置換を</p>
                <BlockMath math="(a_1\ a_2\ \cdots\ a_k)" />
                <p className="mt-2">と書き、長さ <InlineMath math="k" /> の<b>巡回置換（cyclic permutation）</b>または <InlineMath math="k" />-巡回置換という。長さ <InlineMath math="2" /> の巡回置換 <InlineMath math="(a\ b)" /> を<b>互換（transposition）</b>という。恒等置換を <InlineMath math="e" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-8 (<InlineMath math="S_3" /> の巡回置換表示)</span>}>
                <p>(1) Example 1.2-7 (1) の 6 個の置換は、順に</p>
                <BlockMath math="S_3 = \{e, (1\,2), (1\,3), (2\,3), (1\,2\,3), (1\,3\,2)\}" />
                <p className="mt-2">と書ける。たとえば <InlineMath math="(1\,2\,3)" /> は <InlineMath math="1 \mapsto 2 \mapsto 3 \mapsto 1" /> と動かす置換である。<InlineMath math="(1\,2\,3) = (2\,3\,1) = (3\,1\,2)" /> のように、巡回的にずらした書き方は同じ置換を表す。</p>
                <p className="mt-2">(2) <InlineMath math="(1\,2)(1\,3)" /> を計算する。<InlineMath math="(1\,3)" /> を先に施すので、<InlineMath math="1 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 2 \mapsto 1" /> となり、<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> である。同様に <InlineMath math="(1\,3)(1\,2)" /> は <InlineMath math="1 \mapsto 2 \mapsto 2" />、<InlineMath math="2 \mapsto 1 \mapsto 3" />、<InlineMath math="3 \mapsto 3 \mapsto 1" /> より <InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" /> である。</p>

            </ContentBox>

            <p>
                置換の積の計算では、どちらを先に施すかを取り違えると答えが変わってしまいます。この点は文献によって流儀が分かれるので、注意が必要です。
            </p>

            <ContentBox type="remark" title="積の順序の流儀">
                <p>本サイトでは <InlineMath math="\sigma\tau" /> を「<InlineMath math="\tau" /> を先に施し、次に <InlineMath math="\sigma" /> を施す」置換と定めています。これは写像の合成 <InlineMath math="\sigma \circ \tau" /> と同じ順序です。一方、置換を右側から作用させて <InlineMath math="\sigma\tau" /> を「<InlineMath math="\sigma" /> を先に施す」と読む文献も少なくありません。その流儀では Example 1.2-8 (2) の答えが入れ替わり、<InlineMath math="(1\,2)(1\,3) = (1\,2\,3)" /> となります。他の本と計算結果が食い違ったときは、まず積の流儀を確認してください。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直積群</h2>

            <p>
                最後に、すでに知っている群を組み合わせて新しい群を作る方法を紹介します。平面 <InlineMath math="\mathbb{R}^2" /> のベクトルの和が成分ごとの和であるように、二つの群の元の組に成分ごとの演算を入れます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-6 (直積群)">
                <p>群 <InlineMath math="G, H" /> の直積集合 <InlineMath math="G \times H" /> に</p>
                <BlockMath math="(g_1, h_1)(g_2, h_2) = (g_1 g_2, h_1 h_2)" />
                <p className="mt-2">で演算を定めたものを、<InlineMath math="G" /> と <InlineMath math="H" /> の<b>直積（direct product）</b>または直積群という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-9 (<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />)</span>}>
                <p><InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> の元を <InlineMath math="e = (\overline{0}, \overline{0})" />、<InlineMath math="a = (\overline{1}, \overline{0})" />、<InlineMath math="b = (\overline{0}, \overline{1})" />、<InlineMath math="c = (\overline{1}, \overline{1})" /> とおく。成分ごとに <InlineMath math="2" /> を法として足すと、演算表は次のようになる。</p>
                <BlockMath math="\begin{array}{c|cccc} + & e & a & b & c \\ \hline e & e & a & b & c \\ a & a & e & c & b \\ b & b & c & e & a \\ c & c & b & a & e \end{array}" />
                <p className="mt-2">すべての元 <InlineMath math="x" /> が <InlineMath math="x + x = e" /> をみたす。一方 <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> では <InlineMath math="\overline{1} + \overline{1} = \overline{2} \neq \overline{0}" /> である。どちらも位数 <InlineMath math="4" /> の群だが、演算の構造が異なる。</p>

            </ContentBox>

            <p>
                この例で演算表を書き出しましたが、一般に直積が群になることは次のように確かめられます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (直積群は群である)">
                <p>群 <InlineMath math="G, H" /> について、<InlineMath math="G \times H" /> は群である。<InlineMath math="G, H" /> が有限群なら <InlineMath math="|G \times H| = |G||H|" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G, H" /> の単位元を <InlineMath math="e_G, e_H" /> とする。</p>
                <p className="mt-2">結合律：成分ごとに <InlineMath math="G" />、<InlineMath math="H" /> の結合律を使うと</p>
                <BlockMath math="\begin{aligned} &\bigl((g_1, h_1)(g_2, h_2)\bigr)(g_3, h_3) \\ &\quad = \bigl((g_1 g_2) g_3, (h_1 h_2) h_3\bigr) \\ &\quad = \bigl(g_1 (g_2 g_3), h_1 (h_2 h_3)\bigr) \\ &\quad = (g_1, h_1)\bigl((g_2, h_2)(g_3, h_3)\bigr) \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">単位元：<InlineMath math="(e_G, e_H)(g, h) = (g, h)(e_G, e_H) = (g, h)" /> なので、<InlineMath math="(e_G, e_H)" /> が単位元である。</p>
                <p className="mt-2">逆元：<InlineMath math="(g, h)(g^{-1}, h^{-1}) = (g^{-1}, h^{-1})(g, h) = (e_G, e_H)" /> なので、<InlineMath math="(g^{-1}, h^{-1})" /> が <InlineMath math="(g, h)" /> の逆元である。</p>
                <p className="mt-2">元の個数は直積集合の元の個数なので <InlineMath math="|G||H|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Example 1.2-9 の群 <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> は、クラインの四元群と呼ばれる重要な群で、§7.4 で詳しく扱います。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>数の加法群 <InlineMath math="\mathbb{Z}, \mathbb{Q}, \mathbb{R}, \mathbb{C}" /> と乗法群 <InlineMath math="\mathbb{Q}^{\times}, \mathbb{R}^{\times}, \mathbb{C}^{\times}" />、<InlineMath math="1" /> の <InlineMath math="n" /> 乗根の群 <InlineMath math="\mu_n" /> は基本的な群である。</li>
                    <li><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は加法で位数 <InlineMath math="n" /> の群、既約剰余類群 <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> は乗法で位数 <InlineMath math="\phi(n)" /> の群である。</li>
                    <li>一般線形群 <InlineMath math="GL_n(\mathbb{R})" /> と対称群 <InlineMath math="S_n" />（位数 <InlineMath math="n!" />）では、演算の順序で結果が変わる。置換の積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す。</li>
                    <li>巡回置換 <InlineMath math="(a_1\ \cdots\ a_k)" /> と互換 <InlineMath math="(a\ b)" /> の記法で置換を簡潔に表せる。</li>
                    <li>群 <InlineMath math="G, H" /> の直積 <InlineMath math="G \times H" /> は成分ごとの演算で群になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
