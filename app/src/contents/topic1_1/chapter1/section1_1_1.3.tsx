import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1, Fig1_3_2 } from '../figures/Figures';

export default function InnerProductAndNorm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                §1.2 では和とスカラー倍を定義しました。これらの演算だけでは、ベクトルの<strong>長さ</strong>や
                2つのベクトルの<strong>なす角</strong>を扱うことができません。
                本節では、それらを定量化するための道具として<strong>内積</strong>と<strong>ノルム</strong>を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 内積
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">内積</h2>

            {/* Definition 1.3-1 */}
            <p className="leading-relaxed">長さや角度を数で表すには、2つのベクトルから1つの実数を取り出す仕組みが必要です。内積は、対応する成分を掛けて足し合わせるという単純な計算でその役割を果たします。結果はベクトルではなく実数であることに、最初に注意してください。定義は次のとおりです。</p>

            <ContentBox type="definition" title="Definition 1.3-1 （内積）">
                <p>
                    <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> に対し、<strong>内積</strong>（inner product）<InlineMath math="\mathbf{a} \cdot \mathbf{b}" /> を
                </p>
                <BlockMath math="\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \cdots + a_n b_n" />
                <p>
                    と定める。内積の値は<strong>実数（スカラー）</strong>であることに注意する。
                    <InlineMath math="\langle \mathbf{a}, \mathbf{b} \rangle" /> と書く流儀もある。
                </p>
            </ContentBox>

            {/* Example 1.3-1 */}
            <ContentBox type="example" title="Example 1.3-1">
                <p>次の内積を計算せよ。</p>
                <BlockMath math="\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 4 \\ 2 \\ -1 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <BlockMath math="\mathbf{a} \cdot \mathbf{b} = 2 \cdot 4 + (-1) \cdot 2 + 3 \cdot (-1) = 8 - 2 - 3 = 3." />
            </ContentBox>

            <h3 className="text-xl font-bold mt-10 mb-4">内積の基本性質</h3>

            {/* Proposition 1.3-1 */}
            <p className="leading-relaxed">内積は、数の積とよく似た計算規則に従います。成分に戻らなくても式を展開できるようにするため、基本となる性質をまとめます。いずれも、実数の交換法則と分配法則を成分ごとに使えば確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 （内積の基本性質）">
                <p><InlineMath math="\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^n" />、<InlineMath math="\lambda \in \mathbb{R}" /> に対し、以下が成り立つ。</p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><strong>対称性：</strong> <InlineMath math="\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}" /></li>
                    <li><strong>線形性 I：</strong> <InlineMath math="(\mathbf{a} + \mathbf{b}) \cdot \mathbf{c} = \mathbf{a} \cdot \mathbf{c} + \mathbf{b} \cdot \mathbf{c}" /></li>
                    <li><strong>線形性 II：</strong> <InlineMath math="(\lambda \mathbf{a}) \cdot \mathbf{b} = \lambda (\mathbf{a} \cdot \mathbf{b})" /></li>
                    <li><strong>正定値性：</strong> <InlineMath math="\mathbf{a} \cdot \mathbf{a} \geq 0" />、かつ <InlineMath math="\mathbf{a} \cdot \mathbf{a} = 0 \iff \mathbf{a} = \mathbf{0}" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各性質を、Definition 1.3-1 の和の形に戻して確かめる。</p>
                <p>1. 実数の乗法の交換法則 <InlineMath math="a_i b_i = b_i a_i" /> より、</p>
                <BlockMath math="\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_i b_i = \sum_{i=1}^{n} b_i a_i = \mathbf{b} \cdot \mathbf{a}." />
                <p>2. <InlineMath math="\mathbf{a} + \mathbf{b}" /> の第 <InlineMath math="i" /> 成分は <InlineMath math="a_i + b_i" /> なので、分配法則より</p>
                <BlockMath math="\begin{aligned} (\mathbf{a} + \mathbf{b}) \cdot \mathbf{c} &= \sum_{i=1}^{n} (a_i + b_i) c_i \\ &= \sum_{i=1}^{n} a_i c_i + \sum_{i=1}^{n} b_i c_i \\ &= \mathbf{a} \cdot \mathbf{c} + \mathbf{b} \cdot \mathbf{c}. \end{aligned}" />
                <p>3. <InlineMath math="\lambda\mathbf{a}" /> の第 <InlineMath math="i" /> 成分は <InlineMath math="\lambda a_i" /> なので、</p>
                <BlockMath math="(\lambda\mathbf{a}) \cdot \mathbf{b} = \sum_{i=1}^{n} \lambda a_i b_i = \lambda \sum_{i=1}^{n} a_i b_i = \lambda(\mathbf{a} \cdot \mathbf{b})." />
                <p>4. <InlineMath math="\displaystyle \mathbf{a} \cdot \mathbf{a} = \sum_{i=1}^{n} a_i^2" /> であり、実数の2乗は <InlineMath math="0" /> 以上なので、<InlineMath math="\mathbf{a} \cdot \mathbf{a} \geq 0" /> である。
                    <InlineMath math="\mathbf{a} = \mathbf{0}" /> なら明らかに <InlineMath math="\mathbf{a} \cdot \mathbf{a} = 0" /> である。
                    逆に <InlineMath math="\mathbf{a} \cdot \mathbf{a} = 0" /> とすると、<InlineMath math="0" /> 以上の数 <InlineMath math="a_1^2, \ldots, a_n^2" /> の和が <InlineMath math="0" /> なので、どの <InlineMath math="a_i^2" /> も <InlineMath math="0" /> である。
                    よって全ての <InlineMath math="a_i" /> が <InlineMath math="0" /> で、<InlineMath math="\mathbf{a} = \mathbf{0}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                性質 2 と 3 を合わせると、内積は和とスカラー倍を「外に出せる」ことがわかります。対称性（性質 1）を使えば、右側の因子についても同じことが言えます。
                性質 4 に登場する <InlineMath math="\mathbf{a} \cdot \mathbf{a}" /> は <InlineMath math="a_1^2 + a_2^2 + \cdots + a_n^2 \geq 0" /> であり、
                全成分が <InlineMath math="0" /> のときに限り <InlineMath math="0" /> になります。この値の平方根がベクトルの「長さ」を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ノルム
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">ノルム</h2>

            {/* Definition 1.3-2 */}
            <p className="leading-relaxed">平面のベクトル <InlineMath math="(a_1, a_2)" /> の矢印の長さは、三平方の定理から <InlineMath math="\sqrt{a_1^2 + a_2^2}" /> です。根号の中は、自分自身との内積にほかなりません。この観察を、次元によらない長さの定義として採用します。</p>

            <ContentBox type="definition" title="Definition 1.3-2 （ノルム・大きさ）">
                <p>
                    <InlineMath math="\mathbf{a} \in \mathbb{R}^n" /> に対し、<strong>ノルム</strong>（norm）または<strong>大きさ</strong>（magnitude）<InlineMath math="\|\mathbf{a}\|" /> を
                </p>
                <BlockMath math="\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}} = \sqrt{a_1^2 + a_2^2 + \cdots + a_n^2}" />
                <p>
                    と定める。<InlineMath math="\mathbb{R}^2, \mathbb{R}^3" /> ではこれは通常の意味での<strong>ベクトルの長さ</strong>（ユークリッド距離）に一致する。
                </p>
            </ContentBox>

            {/* Example 1.3-2 */}
            <ContentBox type="example" title="Example 1.3-2">
                <p>次のベクトルのノルムを求めよ。</p>
                <p className="mb-4">
                    <strong>（1）</strong> <InlineMath math="\mathbf{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix} \in \mathbb{R}^2" /> &nbsp;&nbsp;&nbsp;
                    <strong>（2）</strong> <InlineMath math="\mathbf{b} = \begin{pmatrix} 1 \\ -2 \\ 2 \end{pmatrix} \in \mathbb{R}^3" /> &nbsp;&nbsp;&nbsp;
                    <strong>（3）</strong> <InlineMath math="\mathbf{c} = \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix} \in \mathbb{R}^4" />
                </p>
                <p className="font-bold mt-4">解．</p>
                <div className="overflow-x-auto">
                    <BlockMath math="\begin{aligned} &(1)\quad \|\mathbf{a}\| = \sqrt{3^2 + 4^2} = \sqrt{9+16} = \sqrt{25} = 5. \\ &(2)\quad \|\mathbf{b}\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1+4+4} = \sqrt{9} = 3. \\ &(3)\quad \|\mathbf{c}\| = \sqrt{1^2+1^2+1^2+1^2} = \sqrt{4} = 2. \end{aligned}" />
                </div>
            </ContentBox>

            <h3 className="text-xl font-bold mt-10 mb-4">ノルムの基本性質</h3>

            {/* Proposition 1.3-2 */}
            <ContentBox type="proposition" title="Proposition 1.3-2 （ノルムの基本性質）">
                <p><InlineMath math="\mathbf{a} \in \mathbb{R}^n" />、<InlineMath math="\lambda \in \mathbb{R}" /> に対し、以下が成り立つ。</p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="\|\mathbf{a}\| \geq 0" />、かつ <InlineMath math="\|\mathbf{a}\| = 0 \iff \mathbf{a} = \mathbf{0}" /></li>
                    <li><InlineMath math="\|\lambda \mathbf{a}\| = |\lambda| \, \|\mathbf{a}\|" /></li>
                </ol>
                <p className="mt-4">
                    性質 2 の <InlineMath math="|\lambda|" /> は実数 <InlineMath math="\lambda" /> の絶対値である。
                    たとえば <InlineMath math="\lambda = -3" /> のとき <InlineMath math="\|-3\mathbf{a}\| = 3\|\mathbf{a}\|" /> となり、
                    ベクトルを <InlineMath math="-3" /> 倍しても長さは <InlineMath math="3" /> 倍になるだけで符号はつかない。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    1. 平方根は <InlineMath math="0" /> 以上なので、<InlineMath math="\|\mathbf{a}\| \geq 0" /> である。
                    また <InlineMath math="\|\mathbf{a}\| = 0" /> と <InlineMath math="\mathbf{a} \cdot \mathbf{a} = 0" /> は同値であり、Proposition 1.3-1 の性質 4 より、これは <InlineMath math="\mathbf{a} = \mathbf{0}" /> と同値である。
                </p>
                <p>2. Proposition 1.3-1 の性質 1 と 3 より、</p>
                <BlockMath math="(\lambda\mathbf{a}) \cdot (\lambda\mathbf{a}) = \lambda^2 (\mathbf{a} \cdot \mathbf{a})" />
                <p>である。両辺の <InlineMath math="0" /> 以上の平方根をとると、<InlineMath math="\sqrt{\lambda^2} = |\lambda|" /> より次を得る。</p>
                <BlockMath math="\|\lambda\mathbf{a}\| = |\lambda| \, \|\mathbf{a}\|" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <h3 className="text-xl font-bold mt-10 mb-4">単位ベクトル</h3>

            {/* Definition 1.3-3 */}
            <p className="leading-relaxed">向きだけを問題にしたいときには、長さをそろえておくと便利です。零でないベクトルをそのノルムで割ると、向きを変えずに長さ <InlineMath math="1" /> のベクトルが得られます。この操作を正規化といいます。</p>

            <ContentBox type="definition" title="Definition 1.3-3 （単位ベクトル）">
                <p>
                    ノルムが <InlineMath math="1" /> であるベクトル、すなわち <InlineMath math="\|\mathbf{a}\| = 1" /> を満たす <InlineMath math="\mathbf{a}" /> を
                    <strong>単位ベクトル</strong>（unit vector）という。
                    また、零ベクトルでない任意のベクトル <InlineMath math="\mathbf{a}" /> に対し、
                </p>
                <BlockMath math="\hat{\mathbf{a}} = \frac{\mathbf{a}}{\|\mathbf{a}\|}" />
                <p>
                    は <InlineMath math="\mathbf{a}" /> と同じ向きを持つ単位ベクトルである。
                    これを <InlineMath math="\mathbf{a}" /> を<strong>正規化</strong>（normalize）するという。
                </p>
            </ContentBox>

            {/* Example 1.3-3 */}
            <ContentBox type="example" title="Example 1.3-3">
                <p>
                    <InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}" /> を正規化せよ。
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>まず <InlineMath math="\|\mathbf{a}\|" /> を求める。</p>
                <BlockMath math="\|\mathbf{a}\| = \sqrt{1^2 + 2^2 + (-2)^2} = \sqrt{1+4+4} = 3." />
                <p>したがって、</p>
                <BlockMath math="\hat{\mathbf{a}} = \frac{1}{3}\begin{pmatrix}1\\2\\-2\end{pmatrix} = \begin{pmatrix}1/3\\2/3\\-2/3\end{pmatrix}." />
                <p>
                    確認：<InlineMath math="\|\hat{\mathbf{a}}\| = \sqrt{(1/3)^2 + (2/3)^2 + (-2/3)^2} = \sqrt{1/9+4/9+4/9} = \sqrt{9/9} = 1" />. &nbsp; 正しい。
                </p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>ベクトル <InlineMath math="\mathbf{a}=(1,2,-2)" /> の大きさは <InlineMath math="\|\mathbf{a}\|=3" /> であり、大きさで割ると、長さ <InlineMath math="1" /> の単位ベクトル <InlineMath math="\hat{\mathbf{a}}=(1/3,2/3,-2/3)" /> になる。</>}>
                <Fig1_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 内積とノルムの関係——なす角
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">内積とノルムの関係——なす角</h2>

            <p>
                <InlineMath math="\mathbb{R}^2, \mathbb{R}^3" /> では、内積とノルムを使って2つのベクトルの<strong>なす角</strong>を表すことができます。
                ここでのなす角とは、2つのベクトルを原点を始点とする矢印として描いたときに、矢印どうしが作る角 <InlineMath math="\theta" />（<InlineMath math="0 \leq \theta \leq \pi" />）のことです。
                これが内積の幾何学的な意味の核心です。
            </p>

            {/* Proposition 1.3-3 */}
            <ContentBox type="proposition" title="Proposition 1.3-3 （内積となす角）">
                <p>
                    <InlineMath math="n = 2" /> または <InlineMath math="n = 3" /> とする。零ベクトルでない <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> のなす角を <InlineMath math="\theta\ (0 \leq \theta \leq \pi)" /> とすると、次が成り立つ。
                </p>
                <BlockMath math="\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \, \|\mathbf{b}\| \cos\theta" />
                <p>
                    同値な表現として、
                </p>
                <BlockMath math="\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\| \, \|\mathbf{b}\|}." />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    まず、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> が同じ直線上にない場合を考える。
                    原点 O、<InlineMath math="\mathbf{a}" /> の終点 A、<InlineMath math="\mathbf{b}" /> の終点 B は三角形をなし、
                    辺の長さは <InlineMath math="\mathrm{OA} = \|\mathbf{a}\|" />、<InlineMath math="\mathrm{OB} = \|\mathbf{b}\|" />、<InlineMath math="\mathrm{AB} = \|\mathbf{a} - \mathbf{b}\|" />、O における角は <InlineMath math="\theta" /> である。
                    余弦定理より、
                </p>
                <BlockMath math="\|\mathbf{a} - \mathbf{b}\|^2 = \|\mathbf{a}\|^2 + \|\mathbf{b}\|^2 - 2\|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta." />
                <p>一方、Proposition 1.3-1 の性質 1〜3 を使って展開すると、</p>
                <BlockMath math="\begin{aligned} \|\mathbf{a} - \mathbf{b}\|^2 &= (\mathbf{a} - \mathbf{b}) \cdot (\mathbf{a} - \mathbf{b}) \\ &= \|\mathbf{a}\|^2 - 2\,\mathbf{a} \cdot \mathbf{b} + \|\mathbf{b}\|^2. \end{aligned}" />
                <p>2つの式を比べると <InlineMath math="\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta" /> を得る。</p>
                <p>
                    次に、同じ直線上にある場合は、ある実数 <InlineMath math="t \neq 0" /> で <InlineMath math="\mathbf{b} = t\mathbf{a}" /> と書ける。
                    <InlineMath math="t > 0" /> なら <InlineMath math="\theta = 0" /> で、<InlineMath math="\mathbf{a} \cdot \mathbf{b} = t\|\mathbf{a}\|^2" />、<InlineMath math="\|\mathbf{b}\| = t\|\mathbf{a}\|" /> より両辺はともに <InlineMath math="t\|\mathbf{a}\|^2" /> である。
                    <InlineMath math="t < 0" /> なら <InlineMath math="\theta = \pi" /> で、<InlineMath math="\|\mathbf{b}\| = -t\|\mathbf{a}\|" />（Proposition 1.3-2）より右辺は <InlineMath math="-t\|\mathbf{a}\|^2 \cdot (-1) = t\|\mathbf{a}\|^2" /> となり、左辺と一致する。
                    2つ目の式は、1つ目の式の両辺を <InlineMath math="\|\mathbf{a}\|\,\|\mathbf{b}\| > 0" /> で割れば得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n \geq 4" /> では矢印を描けないので、なす角を図から決めることはできません。
                そこで、次節の Theorem 1.4-1（コーシー・シュワルツの不等式）で右辺の分数が <InlineMath math="-1" /> 以上 <InlineMath math="1" /> 以下であることを確かめたうえで、
                この式を <InlineMath math="\mathbb{R}^n" /> でのなす角の<em>定義</em>として使います。
            </p>

            <Figure label="Figure 1.3-2" caption={<>内積となす角。<InlineMath math="\mathbf{b}" /> の <InlineMath math="\mathbf{a}" /> 方向への正射影の長さは <InlineMath math="\|\mathbf{b}\|\cos\theta" /> で、内積 <InlineMath math="\mathbf{a}\cdot\mathbf{b}" /> は、これに <InlineMath math="\|\mathbf{a}\|" /> を掛けたものである。</>}>
                <Fig1_3_2 />
            </Figure>

            <p className="leading-relaxed">次の備考で、なす角が直角のときを調べます。</p>

            <ContentBox type="remark" title="直交の条件">
                <p>
                    Proposition 1.3-3 より、<InlineMath math="\theta = 90^\circ" />（すなわち <InlineMath math="\cos\theta = 0" />）のとき
                    <InlineMath math="\mathbf{a} \cdot \mathbf{b} = 0" /> が成り立ちます。
                    逆に <InlineMath math="\mathbf{a} \cdot \mathbf{b} = 0" /> ならば <InlineMath math="\theta = 90^\circ" /> です。
                    この事実を<strong>直交条件</strong>と呼び、非常によく使います：
                </p>
                <BlockMath math="\mathbf{a} \perp \mathbf{b} \iff \mathbf{a} \cdot \mathbf{b} = 0." />
            </ContentBox>

            <p className="leading-relaxed">
                なす角の公式は、内積と2つのノルムという、成分から計算できる量だけで角度を求めるものです。実際に角度を求めてみます。
            </p>

            {/* Example 1.3-4 */}
            <ContentBox type="example" title="Example 1.3-4">
                <p>次の2つのベクトルのなす角 <InlineMath math="\theta" /> を求めよ。</p>
                <BlockMath math="\mathbf{a} = \begin{pmatrix} 1 \\ \sqrt{3} \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} \sqrt{3} \\ 1 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <BlockMath math="\mathbf{a} \cdot \mathbf{b} = 1 \cdot \sqrt{3} + \sqrt{3} \cdot 1 = 2\sqrt{3}." />
                <BlockMath math="\|\mathbf{a}\| = \sqrt{1 + 3} = 2, \qquad \|\mathbf{b}\| = \sqrt{3 + 1} = 2." />
                <BlockMath math="\cos\theta = \frac{2\sqrt{3}}{2 \cdot 2} = \frac{\sqrt{3}}{2}." />
                <p>
                    <InlineMath math="0 \leq \theta \leq \pi" /> の範囲で <InlineMath math="\cos\theta = \frac{\sqrt{3}}{2}" /> を満たすのは
                    <InlineMath math="\theta = \frac{\pi}{6}\ (= 30^\circ)" /> である。
                </p>
            </ContentBox>

            {/* Example 1.3-5 */}
            <ContentBox type="example" title="Example 1.3-5">
                <p>
                    <InlineMath math="\mathbf{a} = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}" /> と直交するベクトルを
                    <InlineMath math="\mathbf{b} = \begin{pmatrix} x \\ 1 \\ 3 \end{pmatrix}" /> の形で求めよ。
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>直交条件 <InlineMath math="\mathbf{a} \cdot \mathbf{b} = 0" /> より、</p>
                <BlockMath math="2x + 1 \cdot 1 + (-1) \cdot 3 = 0 \implies 2x - 2 = 0 \implies x = 1." />
                <p>したがって <InlineMath math="\mathbf{b} = \begin{pmatrix}1\\1\\3\end{pmatrix}" />。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">内積という1つの計算から、長さと角度という2つの幾何学的な量が取り出せました。4次元以上では矢印を描けませんが、式のほうはそのまま意味をもちます。ここで長さや角度の基礎になっているのが、次節で証明する不等式です。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積 <InlineMath math="\mathbf{a} \cdot \mathbf{b} = \sum a_i b_i" /> は対応する成分の積の和で、値はスカラー（Definition 1.3-1）。</li>
                    <li>ノルム <InlineMath math="\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}}" /> はベクトルの長さを表す（Definition 1.3-2）。</li>
                    <li><InlineMath math="\hat{\mathbf{a}} = \mathbf{a}/\|\mathbf{a}\|" /> とおくことで <InlineMath math="\mathbf{a}" /> を正規化できる（Definition 1.3-3）。</li>
                    <li>なす角 <InlineMath math="\theta" /> は <InlineMath math="\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\|\|\mathbf{b}\|}" /> で求まる（Proposition 1.3-3）。</li>
                    <li><InlineMath math="\mathbf{a} \perp \mathbf{b} \iff \mathbf{a} \cdot \mathbf{b} = 0" /> が直交の判定条件である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
