import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiceAndRecursionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">停止問題のほかにも、プログラムについて知りたいことはたくさんあります。出力が常に <InlineMath math="0" /> か、すべての入力で停止するか、2つのプログラムは同じ関数を計算するか、などです。これらは1つずつ調べるまでもなく、まとめて決定不可能だと分かります。</p>

            <p className="leading-relaxed">もう1つの主題は、プログラムが自分自身の番号を参照できるという定理です。一見すると循環した定義に見えますが、パラメータ定理を2回使えば正当化できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ライスの定理</h2>

            <p className="leading-relaxed">番号ではなく、計算される関数のほうに関心があるとき、同じ関数を計算する番号は区別しないことになります。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (指数集合)">
                <p>集合 <InlineMath math="A \subseteq \mathbb{N}" /> が、<InlineMath math="\varphi_x = \varphi_y" /> かつ <InlineMath math="x \in A" /> ならば <InlineMath math="y \in A" /> をみたすとき、<InlineMath math="A" /> を<b>指数集合</b>（index set）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (指数集合とそうでない集合)">
                <p>全域な関数を計算する番号の全体 <InlineMath math="\mathrm{Tot} = \{ x : \varphi_x \text{ is total} \}" /> は指数集合である。一方、遷移の個数が <InlineMath math="5" /> 以下の機械の番号の全体は指数集合でない。同じ関数を計算する、もっと長い機械がいくらでも作れるからである。後者は番号を復号すれば判定できる。</p>
            </ContentBox>

            <p className="leading-relaxed">指数集合の言葉を使うと、関数の性質が判定できないことを一度に述べられます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ライスの定理)">
                <p>指数集合 <InlineMath math="A" /> が空でも <InlineMath math="\mathbb{N}" /> 全体でもなければ、<InlineMath math="A" /> は再帰的でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どこでも定義されない関数の番号を <InlineMath math="a" /> とする。必要なら <InlineMath math="A" /> を補集合に取り替えて <InlineMath math="a \notin A" /> とし、<InlineMath math="b \in A" /> を固定する。次の2変数関数は部分再帰的である。</p>
                <BlockMath math="g(x, y) \simeq \varphi_b(y) + Z(\varphi_x(x))" />
                <p className="mt-2"><InlineMath math="g(x, y)" /> は、<InlineMath math="x \in K" /> なら <InlineMath math="\varphi_b(y)" /> と一致し、<InlineMath math="x \notin K" /> ならどこでも定義されない。パラメータ定理により、原始再帰関数 <InlineMath math="r" /> で <InlineMath math="\varphi_{r(x)}(y) \simeq g(x, y)" /> となるものがある。<InlineMath math="x \in K" /> なら <InlineMath math="\varphi_{r(x)} = \varphi_b" /> だから <InlineMath math="r(x) \in A" />、<InlineMath math="x \notin K" /> なら <InlineMath math="\varphi_{r(x)} = \varphi_a" /> だから <InlineMath math="r(x) \notin A" /> である。<InlineMath math="A" /> が再帰的なら <InlineMath math="K" /> が再帰的になり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理からどんな結論がすぐに出るかを確かめます。</p>

            <ContentBox type="example" title="Example 2.3-2 (プログラムの性質)">
                <p><InlineMath math="\mathrm{Tot}" /> は、空でも全体でもない指数集合なので再帰的でない。また、固定した番号 <InlineMath math="b" /> と同じ関数を計算する番号の全体 <InlineMath math="\{ x : \varphi_x = \varphi_b \}" /> も再帰的でない。したがって、2つのプログラムが同じ働きをするかを判定する方法はない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再帰定理</h2>

            <p className="leading-relaxed">自分自身を呼び出すのではなく、自分のプログラムの番号そのものを使うプログラムが書けます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (クリーネの再帰定理)">
                <p>任意の全域の再帰関数 <InlineMath math="f" /> に対して、次をみたす番号 <InlineMath math="e" /> がある。</p>
                <BlockMath math="\varphi_e = \varphi_{f(e)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>パラメータ定理により、原始再帰関数 <InlineMath math="d" /> で次をみたすものがある。右辺は、まず <InlineMath math="\varphi_u(u)" /> を計算し、得られた数を番号として <InlineMath math="y" /> に適用した値である。</p>
                <BlockMath math="\varphi_{d(u)}(y) \simeq \Phi(\varphi_u(u), y)" />
                <p className="mt-2">合成 <InlineMath math="f \circ d" /> は全域の再帰関数なので、その番号 <InlineMath math="v" /> をとり、<InlineMath math="e = d(v)" /> とする。<InlineMath math="\varphi_v(v) = f(d(v)) = f(e)" /> は定義されるから、次が成り立つ。</p>
                <BlockMath math="\varphi_e(y) \simeq \varphi_{d(v)}(y) \simeq \varphi_{f(e)}(y)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="f" /> はプログラムを書き換える操作と読めます。どんな書き換えをしても、働きが変わらないプログラムが少なくとも1つある、という主張です。</p>

            <ContentBox type="example" title="Example 2.3-3 (自分の番号を出力する機械)">
                <p>パラメータ定理により、定数関数 <InlineMath math="y \mapsto x" /> の番号を返す原始再帰関数 <InlineMath math="f(x)" /> がある。再帰定理の <InlineMath math="e" /> は <InlineMath math="\varphi_e = \varphi_{f(e)}" /> をみたすので、すべての <InlineMath math="y" /> で <InlineMath math="\varphi_e(y) = e" /> である。番号 <InlineMath math="e" /> の機械は、何を入力しても自分自身の番号を出力する。</p>
            </ContentBox>

            <p className="leading-relaxed">自分自身を出力するプログラムは、クワイン（quine）と呼ばれ、実際のプログラミング言語でも書けます。再帰定理は、ライスの定理の別証明も与えます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (再帰定理の応用)">
                <p><InlineMath math="W_e = \{ e \}" /> となる番号 <InlineMath math="e" /> がある。したがって <InlineMath math="\{ x : x \in W_x \}" /> のような自己参照的な条件を満たす集合を、自由に作ることができる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = y" /> のとき <InlineMath math="0" />、<InlineMath math="x \neq y" /> のとき定義されない部分関数 <InlineMath math="g(x, y) \simeq \mu z \, [|x - y| = 0]" /> を考える。パラメータ定理により <InlineMath math="\varphi_{f(x)}(y) \simeq g(x, y)" /> となる原始再帰関数 <InlineMath math="f" /> がある。再帰定理の番号 <InlineMath math="e" /> は <InlineMath math="W_e = W_{f(e)} = \{ e \}" /> をみたす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不動点を使うと、ライスの定理が使えない集合の性質も調べられます。</p>

            <ContentBox type="example" title="Example 2.3-4 (指数集合でないことの確認)">
                <p>上の <InlineMath math="e" /> は <InlineMath math="e \in W_e" /> なので <InlineMath math="e \in K" /> である。<InlineMath math="\varphi_e" /> と同じ関数を計算する別の番号 <InlineMath math="e' \neq e" /> をとると、<InlineMath math="W_{e'} = \{ e \}" /> は <InlineMath math="e'" /> を含まないので <InlineMath math="e' \notin K" /> である。よって <InlineMath math="K" /> は指数集合でない。<InlineMath math="K" /> の決定不可能性は、ライスの定理からは直接には出ない。</p>
            </ContentBox>

            <p className="leading-relaxed">自分自身を参照できるという性質は、実際の計算機の上でも意味をもちます。</p>

            <ContentBox type="remark" title="ウイルスと不動点">
                <p>自分のコピーを作るプログラムが原理的に存在することは、再帰定理の帰結です。コンピュータウイルスが自己複製できるのは、言語の不備ではなく、万能性をもつ言語の性質です。そして「与えられたプログラムがある振る舞いをするか」は、ライスの定理により一般には判定できません。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの定理は性格が異なります。ライスの定理は否定的な結果で、再帰定理は自己参照を作る肯定的な道具です。</p>

            <p className="leading-relaxed">次の節では、決定不可能な問題どうしの難しさを比べる道具を作ります。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非自明な指数集合は再帰的でない（ライスの定理）。</li>
                    <li>全域の再帰的な番号変換には、同じ関数を計算する不動点の番号がある（再帰定理）。</li>
                    <li>再帰定理により、自分の番号を参照するプログラムが作れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
