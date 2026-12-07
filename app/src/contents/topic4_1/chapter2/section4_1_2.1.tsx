import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompletenessAndBanachSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">解析学では、極限を具体的に求める前に、まず極限が存在することを保証したい場面がよくあります。実数でこの役割を果たしたのが完備性でした。本節では、完備なノルム空間であるバナッハ空間を定義し、完備性を級数の言葉で言い換えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バナッハ空間</h2>
            <p className="leading-relaxed">近似解の列を作ったとき、項どうしがいくらでも近づくことは計算で確かめられます。しかし極限が空間の外にあれば、解が得られたことになりません。そこで次の性質を要求します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (バナッハ空間)">
                <p>ノルム空間 <InlineMath math="X" /> のすべてのコーシー列が <InlineMath math="X" /> の元に収束するとき、<InlineMath math="X" /> は<b>完備（complete）</b>であるという。完備なノルム空間を<b>バナッハ空間（Banach space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (完備でないノルム空間)">
                <p><InlineMath math="c_{00}" /> にノルム <InlineMath math="\|\cdot\|_\infty" /> を与える。<InlineMath math="x^{(n)} = (1, 1/2, \ldots, 1/n, 0, 0, \ldots)" /> は、<InlineMath math="m > n" /> で <InlineMath math="\|x^{(m)} - x^{(n)}\|_\infty = 1/(n+1)" /> なのでコーシー列である。もし <InlineMath math="x \in c_{00}" /> に収束すれば、各成分が収束することから <InlineMath math="x_k = 1/k" />（すべての <InlineMath math="k" />）となるが、この数列は <InlineMath math="c_{00}" /> に属さない。よって <InlineMath math="c_{00}" /> は完備でない。一方、<InlineMath math="\mathbb{K}^n" /> は完備なのでバナッハ空間である（Corollary 1.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">バナッハ空間の部分空間がまたバナッハ空間になるのは、閉部分空間の場合です。新しい例を作るときに、まずこの判定を使います。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (閉部分空間の完備性)">
                <p><InlineMath math="X" /> をノルム空間、<InlineMath math="M" /> をその部分空間とする。</p>
                <p>(1) <InlineMath math="X" /> がバナッハ空間で <InlineMath math="M" /> が閉ならば、<InlineMath math="M" /> はバナッハ空間である。</p>
                <p>(2) <InlineMath math="M" /> がバナッハ空間ならば、<InlineMath math="M" /> は <InlineMath math="X" /> で閉である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="M" /> のコーシー列は <InlineMath math="X" /> のコーシー列なので <InlineMath math="x \in X" /> に収束する。<InlineMath math="M" /> は閉なので <InlineMath math="x \in M" /> である（Proposition 1.3-2）。</p>
                <p>(2) <InlineMath math="x_n \in M" /> が <InlineMath math="x \in X" /> に収束するとする。<InlineMath math="(x_n)" /> は <InlineMath math="M" /> のコーシー列なので、ある <InlineMath math="y \in M" /> に収束する。極限の一意性より <InlineMath math="x = y \in M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">級数による完備性の判定</h2>
            <p className="leading-relaxed">ノルム空間では和がとれるので、級数を考えられます。実数の「絶対収束する級数は収束する」という性質は、実は完備性そのものです。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (級数の収束と絶対収束)">
                <p>ノルム空間の点列 <InlineMath math="(x_k)" /> に対し、部分和 <InlineMath math="\displaystyle s_n = \sum_{k=1}^n x_k" /> が収束するとき、級数 <InlineMath math="\displaystyle \sum_k x_k" /> は収束するといい、極限を級数の和という。<InlineMath math="\displaystyle \sum_k \|x_k\| < \infty" /> のとき、級数は<b>絶対収束（absolute convergence）</b>するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (一様ノルムでの絶対収束)">
                <p><InlineMath math="C[0,1]" /> で <InlineMath math="x_k(t) = t^k / k^2" /> とする。<InlineMath math="\|x_k\|_\infty = 1/k^2" /> なので <InlineMath math="\displaystyle \sum_k \|x_k\|_\infty < \infty" /> であり、級数 <InlineMath math="\displaystyle \sum_k x_k" /> は絶対収束する。これは 2-3 実解析のワイエルシュトラスの <InlineMath math="M" /> 判定法の状況である。</p>
            </ContentBox>
            <p className="leading-relaxed">次の定理は、<InlineMath math="L^p" /> などの完備性を示すときの標準的な道具になります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (完備性の級数による特徴づけ)">
                <p>ノルム空間 <InlineMath math="X" /> がバナッハ空間であるための必要十分条件は、絶対収束する級数がすべて収束することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> が完備で <InlineMath math="\displaystyle \sum \|x_k\| < \infty" /> とする。<InlineMath math="m > n" /> に対し</p>
                <BlockMath math="\|s_m - s_n\| \le \sum_{k=n+1}^m \|x_k\|" />
                <p>であり、右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="(s_n)" /> はコーシー列で収束する。</p>
                <p>逆を示す。<InlineMath math="(y_n)" /> をコーシー列とする。番号 <InlineMath math="n_1 < n_2 < \cdots" /> を、<InlineMath math="m, n \ge n_k" /> ならば <InlineMath math="\|y_m - y_n\| < 2^{-k}" /> となるようにとる。<InlineMath math="x_1 = y_{n_1}" />、<InlineMath math="x_{k+1} = y_{n_{k+1}} - y_{n_k}" /> とおくと、<InlineMath math="\|x_{k+1}\| < 2^{-k}" /> なので <InlineMath math="\displaystyle \sum \|x_k\| < \infty" /> である。仮定より <InlineMath math="\displaystyle \sum x_k" /> は収束し、その第 <InlineMath math="k" /> 部分和は <InlineMath math="y_{n_k}" /> である。コーシー列が収束部分列をもつので、<InlineMath math="(y_n)" /> 自身が収束する（Proposition 1.3-1 (3)）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">絶対収束する級数については、ノルムの三角不等式が無限和にも成り立ちます。実際、部分和に対する <InlineMath math="\displaystyle \|s_n\| \le \sum_{k \le n}\|x_k\|" /> の極限をとればよいので</p>
            <BlockMath math="\Bigl\| \sum_{k=1}^\infty x_k \Bigr\| \le \sum_{k=1}^\infty \|x_k\|" />
            <p className="leading-relaxed">です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商空間</h2>
            <p className="leading-relaxed">閉部分空間で割ると、新しいノルム空間が得られます。部分空間の方向の違いを無視して大きさを測る操作です。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (商ノルム)">
                <p><InlineMath math="M" /> をノルム空間 <InlineMath math="X" /> の閉部分空間とする。<b>商空間（quotient space）</b> <InlineMath math="X/M" /> の剰余類 <InlineMath math="x + M" />（<InlineMath math="[x]" /> とも書く）に対して</p>
                <BlockMath math="\|x + M\| = \inf_{m \in M} \|x - m\|" />
                <p>で定まるノルムを<b>商ノルム（quotient norm）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (1点での値を忘れる商)">
                <p><InlineMath math="X = C[0,1]" />（一様ノルム）、<InlineMath math="M = \{ f \mid f(0) = 0 \}" /> とする。<InlineMath math="g \in f + M" /> は <InlineMath math="g(0) = f(0)" /> を満たすので <InlineMath math="\|g\|_\infty \ge |f(0)|" /> であり、定数関数 <InlineMath math="f(0)" /> はこの下限を達成する。よって <InlineMath math="\|f + M\| = |f(0)|" /> となり、<InlineMath math="X/M" /> は <InlineMath math="\mathbb{K}" /> と等長同型である。</p>
            </ContentBox>
            <p className="leading-relaxed">商ノルムが正定値になるのは <InlineMath math="M" /> が閉だからです。完備性は商に受け継がれます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (商空間の完備性)">
                <p><InlineMath math="M" /> を <InlineMath math="X" /> の閉部分空間とする。商ノルムはノルムであり、<InlineMath math="X" /> がバナッハ空間ならば <InlineMath math="X/M" /> もバナッハ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>斉次性と三角不等式は下限の性質から従う。<InlineMath math="\|x + M\| = 0" /> ならば <InlineMath math="m_k \in M" /> で <InlineMath math="m_k \to x" /> となるものがあり、<InlineMath math="M" /> は閉なので <InlineMath math="x \in M" />、すなわち <InlineMath math="x + M = 0" /> である。</p>
                <p>完備性は Theorem 2.1-1 で示す。<InlineMath math="\displaystyle \sum \|x_k + M\| < \infty" /> とする。下限の定義から、<InlineMath math="z_k \in x_k + M" /> を <InlineMath math="\|z_k\| \le \|x_k + M\| + 2^{-k}" /> にとれる。<InlineMath math="\displaystyle \sum \|z_k\| < \infty" /> なので <InlineMath math="\displaystyle z = \sum z_k" /> が <InlineMath math="X" /> で収束する。<InlineMath math="\|u + M\| \le \|u\|" /> より</p>
                <BlockMath math="\begin{aligned} &\Bigl\| (z + M) - \sum_{k=1}^n (x_k + M) \Bigr\| \\ &\quad \le \Bigl\| z - \sum_{k=1}^n z_k \Bigr\| \to 0 \end{aligned}" />
                <p>となり、<InlineMath math="\displaystyle \sum (x_k + M)" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以上で、完備性を確かめる方法と、完備な空間から新しい空間を作る方法がそろいました。</p>

            <ContentBox type="remark" title="バナッハという数学者">
                <p>バナッハは1920年の学位論文で、完備なノルム空間を公理的に定義し、1932年の著書『線形作用素の理論』で体系化しました。個々の関数空間で別々に行われていた議論を、完備性という1つの仮定から導けるようにしたことが、関数解析という分野の始まりになりました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備なノルム空間をバナッハ空間という（Definition 2.1-1）。</li>
                    <li>バナッハ空間の部分空間は、閉であるときに限りバナッハ空間である（Proposition 2.1-1）。</li>
                    <li>完備性は「絶対収束する級数が収束する」ことと同値である（Theorem 2.1-1）。</li>
                    <li>バナッハ空間の閉部分空間による商はバナッハ空間である（Theorem 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
