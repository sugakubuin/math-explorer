import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FreeAndBoundVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">論理式 <InlineMath math="x < y" /> の真偽は <InlineMath math="x, y" /> の値で決まりますが、<InlineMath math="\forall x\, (x < y)" /> の真偽は <InlineMath math="y" /> の値だけで決まります。量化された変数と、そうでない変数は役割が違います。本節ではこの区別を定義し、変数に項を代入するときの注意点を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自由変数と束縛変数</h2>
            <p className="leading-relaxed">積分 <InlineMath math="\displaystyle \int_0^1 f(x, y)\,dx" /> の <InlineMath math="x" /> が値を代入できない変数であるように、量化子は変数を「束縛」します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (自由変数)">
                <p><InlineMath math="\forall x\, \varphi" /> という形の部分論理式において、<InlineMath math="\varphi" /> を量化子 <InlineMath math="\forall x" /> の<b>スコープ（scope、作用域）</b>という。変数 <InlineMath math="x" /> の出現が <InlineMath math="\forall x" /> のスコープ内（または量化子の直後）にあるとき<b>束縛出現（bound occurrence）</b>、そうでないとき<b>自由出現（free occurrence）</b>という。自由出現をもつ変数を<b>自由変数（free variable）</b>といい、その集合 <InlineMath math="\mathrm{FV}(\varphi)" /> は次の再帰で定まる。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>原子論理式では、現れる変数全体</li>
                    <li><InlineMath math="\mathrm{FV}(\neg\varphi) = \mathrm{FV}(\varphi)" /></li>
                    <li><InlineMath math="\mathrm{FV}(\varphi \to \psi) = \mathrm{FV}(\varphi) \cup \mathrm{FV}(\psi)" /></li>
                    <li><InlineMath math="\mathrm{FV}(\forall x\, \varphi) = \mathrm{FV}(\varphi) \setminus \{x\}" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (自由と束縛の判定)">
                <p><InlineMath math="\forall x\, (x < y) \to x = z" /> では、前半の <InlineMath math="x" /> は束縛出現、後半の <InlineMath math="x" /> は自由出現である。自由変数の集合は <InlineMath math="\{x, y, z\}" /> である。同じ変数が、一つの論理式の中で両方の現れ方をすることがある。</p>
            </ContentBox>
            <p className="leading-relaxed">自由変数が <InlineMath math="x_1, \dots, x_n" /> の中に含まれる論理式を <InlineMath math="\varphi(x_1, \dots, x_n)" /> と書きます。これは <InlineMath math="x_1, \dots, x_n" /> についての「性質」を表すと考えられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代入と自由性の条件</h2>
            <p className="leading-relaxed">性質 <InlineMath math="\varphi(x)" /> を特定の対象に当てはめるには、<InlineMath math="x" /> の位置に項を代入します。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (代入)">
                <p>論理式 <InlineMath math="\varphi" /> の中の変数 <InlineMath math="x" /> の<b>自由出現</b>をすべて項 <InlineMath math="t" /> に置き換えて得られる論理式を、<InlineMath math="\varphi[t/x]" /> と書き、<InlineMath math="\varphi" /> への <InlineMath math="t" /> の<b>代入（substitution）</b>という。文脈から明らかなときは <InlineMath math="\varphi(t)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (代入の計算)">
                <p><InlineMath math="\varphi" /> を <InlineMath math="\forall x\, (x < y) \to x = z" /> とすると、<InlineMath math="\varphi[1/x]" /> は <InlineMath math="\forall x\, (x < y) \to 1 = z" /> である。束縛出現の <InlineMath math="x" /> は置き換えない。</p>
            </ContentBox>
            <p className="leading-relaxed">代入には落とし穴があります。<InlineMath math="t" /> に含まれる変数が、代入先の量化子に取り込まれると、意味が変わってしまいます。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (代入可能)">
                <p><InlineMath math="x" /> の自由出現がどれも、<InlineMath math="t" /> に現れる変数 <InlineMath math="y" /> に対する量化子 <InlineMath math="\forall y" /> のスコープ内にないとき、<InlineMath math="t" /> は <InlineMath math="\varphi" /> の <InlineMath math="x" /> に<b>代入可能（substitutable、free for x）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (変数の捕捉)">
                <p>自然数の順序で <InlineMath math="\varphi(x)" /> を <InlineMath math="\exists y\, (x < y)" />、つまり「<InlineMath math="x" /> より大きい数がある」とする。<InlineMath math="t = y" /> を代入すると <InlineMath math="\exists y\, (y < y)" /> となり、これは偽である。<InlineMath math="y" /> が <InlineMath math="\exists y" /> に<b>捕捉</b>されたためで、<InlineMath math="y" /> は <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能でない。一方、<InlineMath math="t = z" /> は代入可能で、<InlineMath math="\exists y\, (z < y)" /> は期待どおり「<InlineMath math="z" /> より大きい数がある」を意味する。</p>
            </ContentBox>
            <p className="leading-relaxed">代入可能性は、いつでも確保できる場合があります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (代入可能である十分条件)">
                <p>次のいずれかが成り立てば、<InlineMath math="t" /> は <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能である。</p>
                <p>(1) <InlineMath math="t" /> が閉項である。</p>
                <p>(2) <InlineMath math="t" /> のどの変数も、<InlineMath math="\varphi" /> の中で量化されていない。</p>
                <p>(3) <InlineMath math="t = x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代入可能でないとは、<InlineMath math="x" /> のある自由出現が、<InlineMath math="t" /> の変数 <InlineMath math="y" /> に対する <InlineMath math="\forall y" /> のスコープ内にあることである。(1) では <InlineMath math="t" /> に変数がないので起こらない。(2) では、そのような <InlineMath math="\forall y" /> が <InlineMath math="\varphi" /> に存在しない。(3) では <InlineMath math="y = x" /> であるが、<InlineMath math="\forall x" /> のスコープ内の <InlineMath math="x" /> は自由出現ではないので、起こらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">代入可能でない場合も、束縛変数の名前を先に付け替えれば解決します。<InlineMath math="\exists y\, (x < y)" /> は <InlineMath math="\exists w\, (x < w)" /> と同じ内容であり、後者には <InlineMath math="y" /> を代入できます。名前の付け替えが意味を変えないことは、§3.2 で意味を定義すると確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (代入と自由変数)">
                <p><InlineMath math="t" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能で、<InlineMath math="x \in \mathrm{FV}(\varphi)" /> とする。<InlineMath math="t" /> の変数全体を <InlineMath math="\mathrm{var}(t)" /> と書くと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathrm{FV}(\varphi[t/x]) \\ &\quad = (\mathrm{FV}(\varphi) \setminus \{x\}) \cup \mathrm{var}(t) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi[t/x]" /> の自由出現は、2種類ある。<InlineMath math="\varphi" /> にあった <InlineMath math="x" /> 以外の変数の自由出現は、そのまま残る。これらは右辺の第1の集合を与える。もう一つは、代入された <InlineMath math="t" /> の中の変数である。代入可能性により、それらはどの量化子にも束縛されず、自由出現となる。<InlineMath math="x" /> の自由出現が少なくとも一つあるので、<InlineMath math="\mathrm{var}(t)" /> の全体が現れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (閉項の代入)">
                <p><InlineMath math="\varphi(x, y)" /> を <InlineMath math="\exists z\, (x + z = y)" /> とする。<InlineMath math="\varphi[\overline{2}/x]" /> は <InlineMath math="\exists z\, (\overline{2} + z = y)" /> であり、自由変数は <InlineMath math="y" /> だけになる。自然数の上では、これは「<InlineMath math="y" /> は2以上である」を意味する。</p>
            </ContentBox>
            <p className="leading-relaxed">閉項を代入するたびに自由変数が一つ減り、すべて代入すれば自由変数のない主張になります。</p>

            <ContentBox type="remark" title="プログラミングの変数スコープとの類似">
                <p>束縛変数は、関数の中の局所変数に似ています。名前を一斉に付け替えても意味は変わりません。変数の捕捉は、プログラミング言語のマクロ展開で起こる名前の衝突と同じ現象です。ラムダ計算では、束縛変数の付け替えを「アルファ変換」と呼び、代入の定義の中で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>量化子に束縛されない出現をもつ変数が自由変数である。</li>
                    <li><InlineMath math="\varphi[t/x]" /> は、<InlineMath math="x" /> の自由出現を項 <InlineMath math="t" /> に置き換えた論理式である。</li>
                    <li>代入で変数が捕捉されないとき、<InlineMath math="t" /> は <InlineMath math="x" /> に代入可能であるという。</li>
                    <li>閉項は常に代入可能であり、束縛変数の付け替えで代入可能にできる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
