import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function Determinant2x2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列式（determinant）は、正方行列に対して定義される「特別な数値」です。
                行列式を使うと、連立方程式の解の公式を作ったり、
                図形の面積や体積の拡大率を知ることができます。
                まずは最も基本的な <InlineMath math="2 \times 2" /> 行列の場合から見ていきましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 2次行列式
            ────────────────────────────── */}
            <p className="leading-relaxed">この節では、2次の場合を取り上げて、定義と図形的な意味の両方を確かめます。ここで得た見方は、次節以降で扱う大きな行列式を理解するときの手がかりになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2次行列式</h2>

            {/* Definition 4.1-1 */}
            <p className="leading-relaxed">2元の連立1次方程式 <InlineMath math="ax + by = e" />、<InlineMath math="cx + dy = f" /> を解くと、解の分母に <InlineMath math="ad - bc" /> という同じ式が現れます。この値が <InlineMath math="0" /> かどうかで、解がただ1つに定まるかが決まります。そこで、この式を行列から取り出した量として名前を付けます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 （2次の行列式）">
                <p>
                    <InlineMath math="2 \times 2" /> 行列 <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> に対して、
                    その<strong>行列式</strong>（determinant）を次のように定義し、<InlineMath math="\det(A)" /> や <InlineMath math="|A|" /> で表す。
                </p>
                <BlockMath math="\det(A) = |A| = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc" />
            </ContentBox>

            {/* Example 4.1-1 */}
            <ContentBox type="example" title="Example 4.1-1">
                <p>次の行列の行列式を求めよ。</p>
                <p>
                    (1) <InlineMath math="A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}" />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    (2) <InlineMath math="B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}" />
                </p>
                <p className="font-bold mt-4">解．</p>
                <p><strong>(1)</strong></p>
                <BlockMath math="\det(A) = 3 \cdot 2 - 1 \cdot 5 = 6 - 5 = 1" />
                <p><strong>(2)</strong></p>
                <BlockMath math="\det(B) = 1 \cdot 4 - 2 \cdot 2 = 4 - 4 = 0" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 幾何学的意味
            ────────────────────────────── */}
            <p className="leading-relaxed">定義の式は、斜めに掛けて引くという覚えやすい形をしています。引く順序を逆にすると符号が変わってしまうので注意してください。また、2つの行が比例している行列では、値は <InlineMath math="0" /> になります。次に、この値の図形的な意味を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何学的意味（符号付き面積）</h2>

            <p>
                <InlineMath math="ad - bc" /> という値は何を表しているのでしょうか。
                実は、行列によって作られる平行四辺形の面積と密接な関係があります。
            </p>

            {/* Theorem 4.1-1 */}
            <ContentBox type="theorem" title="Theorem 4.1-1 （行列式と面積）">
                <p>
                    2つのベクトル <InlineMath math="\mathbf{a} = \begin{pmatrix} a \\ c \end{pmatrix}, \mathbf{b} = \begin{pmatrix} b \\ d \end{pmatrix}" /> が張る平行四辺形の面積 <InlineMath math="S" /> は、
                    これらを列ベクトルとして並べた行列 <InlineMath math="A = [\mathbf{a}, \mathbf{b}]" /> の行列式の絶対値に等しい。
                </p>
                <BlockMath math="S = |\det(A)| = |ad - bc|" />
                <p>
                    ただし、<InlineMath math="\mathbf{a}, \mathbf{b}" /> が同じ直線上にあって平行四辺形がつぶれるときは、<InlineMath math="S = 0" /> とみなす。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\mathbf{a}" /> または <InlineMath math="\mathbf{b}" /> が零ベクトルのときは、両辺とも <InlineMath math="0" /> である。
                    そうでないとき、<InlineMath math="\mathbf{a}, \mathbf{b}" /> のなす角を <InlineMath math="\theta" /> とする。平行四辺形の面積は、底辺 <InlineMath math="\|\mathbf{a}\|" /> と高さ <InlineMath math="\|\mathbf{b}\|\sin\theta" /> の積なので（つぶれる場合は <InlineMath math="\sin\theta = 0" />）、
                    Proposition 1.3-3 を使うと次のようになる。
                </p>
                <BlockMath math="\begin{aligned} S^2 &= \|\mathbf{a}\|^2 \|\mathbf{b}\|^2 (1 - \cos^2\theta) \\ &= \|\mathbf{a}\|^2 \|\mathbf{b}\|^2 - (\mathbf{a} \cdot \mathbf{b})^2 \end{aligned}" />
                <p>成分で書くと、</p>
                <BlockMath math="\begin{aligned} S^2 &= (a^2 + c^2)(b^2 + d^2) - (ab + cd)^2 \\ &= a^2 d^2 + b^2 c^2 - 2abcd \\ &= (ad - bc)^2. \end{aligned}" />
                <p><InlineMath math="S \geq 0" /> なので、両辺の <InlineMath math="0" /> 以上の平方根をとって <InlineMath math="S = |ad - bc|" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>2次の行列式と面積。列ベクトル <InlineMath math="\mathbf{a}" />、<InlineMath math="\mathbf{b}" /> が張る平行四辺形の面積 <InlineMath math="S" /> が、行列式の絶対値に等しい。<InlineMath math="\mathbf{a}" /> から <InlineMath math="\mathbf{b}" /> へ反時計回りなら、符号は正である。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">この定理の要点は、面積が絶対値として得られることです。では、絶対値をとる前の符号には意味があるのでしょうか。</p>

            <ContentBox type="remark" title="行列式の符号と向き（符号付き面積）">
                <p>
                    行列式の符号は、<InlineMath math="\mathbf{a}" /> から <InlineMath math="\mathbf{b}" /> へ、なす角 <InlineMath math="\theta" /> だけ回る向きを表します。
                    反時計回りなら正、時計回りなら負です。このため <InlineMath math="\det(A)" /> は<strong>符号付き面積</strong>とも呼ばれます。
                    たとえば <InlineMath math="\mathbf{a} = (1, 0)" />、<InlineMath math="\mathbf{b} = (0, 1)" /> は反時計回りの配置で <InlineMath math="\det = 1" /> ですが、2本を入れ替えると時計回りになり、<InlineMath math="\det = 0 \cdot 0 - 1 \cdot 1 = -1" /> になります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">具体的な図形の面積を、行列式で求めてみます。</p>

            {/* Example 4.1-2 */}
            <ContentBox type="example" title="Example 4.1-2">
                <p>
                    2点 <InlineMath math="A(3, 1), B(1, 2)" /> と原点 <InlineMath math="O" /> を頂点とする三角形 <InlineMath math="OAB" /> の面積を求めよ。
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>
                    三角形 <InlineMath math="OAB" /> の面積は、<InlineMath math="\overrightarrow{OA}, \overrightarrow{OB}" /> が張る平行四辺形の面積の半分である。
                </p>
                <BlockMath math="\overrightarrow{OA} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}, \quad \overrightarrow{OB} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}" />
                <p>より、三角形の面積は次のようになる。</p>
                <BlockMath math="\begin{aligned} \frac{1}{2} \left| \det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix} \right| &= \frac{1}{2} |3 \cdot 2 - 1 \cdot 1| \\ &= \frac{1}{2} |6 - 1| = \frac{5}{2}. \end{aligned}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">行列式が <InlineMath math="0" /> になるのは、平行四辺形がつぶれて面積をもたないときです。これは2本の列ベクトルが一次従属であることと同じです。1つの数値を計算するだけで、ベクトルの位置関係がわかるわけです。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="2 \times 2" /> 行列式は「たすき掛けの差」: <InlineMath math="ad - bc" />。</li>
                    <li>行列式は、ベクトルが張る平行四辺形の「符号付き面積」を表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
