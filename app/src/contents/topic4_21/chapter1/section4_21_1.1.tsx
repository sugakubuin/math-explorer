import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimitiveRecursiveFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">「この問題はアルゴリズムで解ける」という主張は、アルゴリズムを1つ書けば示せます。ところが「どんなアルゴリズムでも解けない」と主張するには、アルゴリズムの全体を数学の対象として定義しておかなければなりません。この章の目的は、その定義を与えることです。</p>

            <p className="leading-relaxed">扱うのは自然数の上の関数です。以下、<InlineMath math="\mathbb{N}" /> は <InlineMath math="0" /> を含むとし、<InlineMath math="\vec{x} = (x_1, \dots, x_n)" /> と略記します。文字列や有限のグラフなども、番号を付ければ自然数で表せるので、自然数の関数を調べれば十分です。</p>

            <p className="leading-relaxed">最初の節では、簡単な関数から出発して、定められた操作で新しい関数を作る方法を考えます。作り方の記録がそのまま計算の手順になるので、得られる関数は確かに計算できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始再帰関数の定義</h2>

            <p className="leading-relaxed">出発点となる関数と、使ってよい2つの操作を定めます。数学的帰納法で数列を定める、あのやり方を形式化したものです。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (原始再帰関数)">
                <p>次の3種の関数を<b>基本関数</b>という。零関数 <InlineMath math="Z(x) = 0" />、後者関数 <InlineMath math="S(x) = x + 1" />、射影関数 <InlineMath math="P^n_i(x_1, \dots, x_n) = x_i" /> である。関数 <InlineMath math="h, g_1, \dots, g_m" /> から次の関数 <InlineMath math="f" /> を作る操作を<b>合成</b>という。</p>
                <BlockMath math="f(\vec{x}) = h(g_1(\vec{x}), \dots, g_m(\vec{x}))" />
                <p className="mt-2">関数 <InlineMath math="g, h" /> から次の2式で <InlineMath math="f" /> を定める操作を<b>原始再帰</b>という。</p>
                <BlockMath math="\begin{aligned} f(\vec{x}, 0) &= g(\vec{x}), \\ f(\vec{x}, y + 1) &= h(\vec{x}, y, f(\vec{x}, y)) \end{aligned}" />
                <p className="mt-2">基本関数から合成と原始再帰を有限回使って得られる関数を<b>原始再帰関数</b>（primitive recursive function）という。引数のない <InlineMath math="g" /> は定数とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (加法と乗法)">
                <p>加法は <InlineMath math="x + 0 = x" />、<InlineMath math="x + (y + 1) = S(x + y)" /> で定まる。これは <InlineMath math="g = P^1_1" />、<InlineMath math="h(x, y, z) = S(z)" /> の原始再帰であり、<InlineMath math="h" /> は <InlineMath math="S" /> と <InlineMath math="P^3_3" /> の合成である。乗法は <InlineMath math="x \cdot 0 = 0" />、<InlineMath math="x \cdot (y + 1) = x \cdot y + x" /> で定まる。たとえば <InlineMath math="2 \cdot 2 = (2 \cdot 1) + 2 = ((2 \cdot 0) + 2) + 2 = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ要領で、べき乗や階乗も原始再帰で作れます。引き算は自然数の中に収まらないので、次のように打ち切った形を使います。</p>

            <ContentBox type="example" title="Example 1.1-2 (打ち切り引き算)">
                <p>前者関数を <InlineMath math="\mathrm{pd}(0) = 0" />、<InlineMath math="\mathrm{pd}(y + 1) = y" /> で定める。次に <InlineMath math="x \mathbin{\dot{-}} 0 = x" />、<InlineMath math="x \mathbin{\dot{-}} (y + 1) = \mathrm{pd}(x \mathbin{\dot{-}} y)" /> とすると、<InlineMath math="x \geq y" /> のとき <InlineMath math="x \mathbin{\dot{-}} y = x - y" />、<InlineMath math="x < y" /> のとき <InlineMath math="0" /> となる。これを使うと次の関数も原始再帰的である。</p>
                <BlockMath math="|x - y| = (x \mathbin{\dot{-}} y) + (y \mathbin{\dot{-}} x)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始再帰的述語</h2>

            <p className="leading-relaxed">計算では「もし〜ならば」という場合分けが欠かせません。真偽を <InlineMath math="1" /> と <InlineMath math="0" /> で表すと、条件も関数として扱えます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (原始再帰的述語)">
                <p>関係 <InlineMath math="R \subseteq \mathbb{N}^n" /> の<b>特性関数</b> <InlineMath math="\chi_R" /> を、<InlineMath math="R(\vec{x})" /> が成り立てば <InlineMath math="1" />、成り立たなければ <InlineMath math="0" /> をとる関数とする。<InlineMath math="\chi_R" /> が原始再帰的であるとき、<InlineMath math="R" /> は<b>原始再帰的</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (大小と相等)">
                <p><InlineMath math="\mathrm{sg}(0) = 0" />、<InlineMath math="\mathrm{sg}(y + 1) = 1" /> は原始再帰で定まる。<InlineMath math="x < y" /> の特性関数は <InlineMath math="\mathrm{sg}(y \mathbin{\dot{-}} x)" />、<InlineMath math="x = y" /> の特性関数は <InlineMath math="1 \mathbin{\dot{-}} \mathrm{sg}(|x - y|)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">述語を組み合わせて新しい述語を作る操作が、原始再帰性を保つかを調べます。上限のある探索なら保たれる、というのが要点です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (閉包性質)">
                <p>原始再帰的な述語と関数について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="R, Q" /> が原始再帰的なら、否定、かつ、またはで得られる述語もそうである。</p>
                <p className="mt-2">(2) 原始再帰的述語 <InlineMath math="R" /> で場合分けして、原始再帰的関数 <InlineMath math="g, h" /> の値をとる関数は原始再帰的である。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> が原始再帰的なら、<InlineMath math="\displaystyle \sum_{z < y} f(\vec{x}, z)" /> と <InlineMath math="\displaystyle \prod_{z < y} f(\vec{x}, z)" /> もそうである。</p>
                <p className="mt-2">(4) <InlineMath math="R" /> が原始再帰的なら、<InlineMath math="\exists z < y \, R(\vec{x}, z)" /> と <InlineMath math="\forall z < y \, R(\vec{x}, z)" />、および <InlineMath math="R(\vec{x}, z)" /> をみたす最小の <InlineMath math="z < y" />（なければ <InlineMath math="y" />）を返す関数 <InlineMath math="\mu z < y \, R(\vec{x}, z)" /> も原始再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 否定は <InlineMath math="1 \mathbin{\dot{-}} \chi_R" />、かつは <InlineMath math="\chi_R \cdot \chi_Q" />、またはは <InlineMath math="\mathrm{sg}(\chi_R + \chi_Q)" /> である。</p>
                <p className="mt-2">(2) 求める関数は <InlineMath math="g \cdot \chi_R + h \cdot (1 \mathbin{\dot{-}} \chi_R)" /> である。</p>
                <p className="mt-2">(3) 和は、<InlineMath math="y = 0" /> で <InlineMath math="0" />、<InlineMath math="y + 1" /> では前の値に <InlineMath math="f(\vec{x}, y)" /> を足す原始再帰で定まる。積も同様である。</p>
                <p className="mt-2">(4) <InlineMath math="\forall z < y \, R(\vec{x}, z)" /> の特性関数は <InlineMath math="\displaystyle \prod_{z < y} \chi_R(\vec{x}, z)" /> である。存在は否定をとれば得られる。最小の <InlineMath math="z" /> は次の式で与えられる。</p>
                <BlockMath math="\mu z < y \, R(\vec{x}, z) = \sum_{w < y} \prod_{z \leq w} (1 \mathbin{\dot{-}} \chi_R(\vec{x}, z))" />
                <p className="mt-2"><InlineMath math="R" /> を初めてみたす <InlineMath math="z_0" /> があれば、積は <InlineMath math="w < z_0" /> で <InlineMath math="1" />、<InlineMath math="w \geq z_0" /> で <InlineMath math="0" /> になるので、和は <InlineMath math="z_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題があれば、ふつうのプログラムの多くは原始再帰関数として書けます。整数論の基本的な関数で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-4 (素数に関する関数)">
                <p><InlineMath math="x" /> が <InlineMath math="y" /> を割り切ることは <InlineMath math="\exists q < y + 1 \, (x \cdot q = y)" /> と書けるので原始再帰的である。素数であることは、<InlineMath math="x \geq 2" /> かつ <InlineMath math="\forall d < x \, (d \text{ divides } x \to d = 1)" /> と書ける。<InlineMath math="i" /> 番目（<InlineMath math="0" /> から数える）の素数 <InlineMath math="p_i" /> は、<InlineMath math="p_0 = 2" />、<InlineMath math="p_{i+1} = \mu z < p_i! + 2 \, (z \text{ is prime}, z > p_i)" /> で定まる。さらに <InlineMath math="y" /> を割り切る <InlineMath math="p_i" /> の最大指数 <InlineMath math="\mathrm{ex}(y, i)" /> は、<InlineMath math="p_i^{z+1}" /> が <InlineMath math="y" /> を割り切らない最小の <InlineMath math="z < y" /> として得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限列の符号化</h2>

            <p className="leading-relaxed">1つの数の中に有限列を詰め込めると、複数の値を記憶する計算も扱えます。素因数分解の一意性がその鍵です。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (列の符号)">
                <p>有限列 <InlineMath math="(a_0, \dots, a_{k-1})" /> の<b>符号</b>（code）を次の数とする。空列の符号は <InlineMath math="1" /> とする。</p>
                <BlockMath math="\langle a_0, \dots, a_{k-1} \rangle = \prod_{i < k} p_i^{a_i + 1}" />
                <p className="mt-2">符号 <InlineMath math="c" /> に対し、長さ <InlineMath math="\mathrm{lh}(c)" /> と第 <InlineMath math="i" /> 成分 <InlineMath math="(c)_i = \mathrm{ex}(c, i) \mathbin{\dot{-}} 1" /> を定める。<InlineMath math="\mathrm{lh}(c)" /> は、<InlineMath math="p_i" /> が <InlineMath math="c" /> を割り切らない最小の <InlineMath math="i" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (符号の計算)">
                <p>列 <InlineMath math="(2, 0, 1)" /> の符号は <InlineMath math="2^3 \cdot 3^1 \cdot 5^2 = 600" /> である。逆に <InlineMath math="600" /> の素因数分解から指数 <InlineMath math="3, 1, 2" /> が読め、各指数から <InlineMath math="1" /> を引けば元の列に戻る。長さは <InlineMath math="7" /> が <InlineMath math="600" /> を割り切らないことから <InlineMath math="3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、直前の値だけでなく、それまでのすべての値を使う再帰も許されることを述べます。値の列をまとめて1つの数にできることが効きます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (累積帰納法)">
                <p><InlineMath math="h" /> が原始再帰的で、関数 <InlineMath math="f" /> が次をみたすならば、<InlineMath math="f" /> は原始再帰的である。</p>
                <BlockMath math="f(\vec{x}, y) = h(\vec{x}, y, \bar{f}(\vec{x}, y))" />
                <p className="mt-2">ここで <InlineMath math="\bar{f}(\vec{x}, y) = \langle f(\vec{x}, 0), \dots, f(\vec{x}, y - 1) \rangle" /> とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{f}" /> は次の原始再帰で定まる。</p>
                <BlockMath math="\begin{aligned} \bar{f}(\vec{x}, 0) &= 1, \\ \bar{f}(\vec{x}, y + 1) &= \bar{f}(\vec{x}, y) \cdot p_y^{h(\vec{x}, y, \bar{f}(\vec{x}, y)) + 1} \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="\bar{f}" /> は原始再帰的である。<InlineMath math="f(\vec{x}, y) = (\bar{f}(\vec{x}, y + 1))_y" /> だから、<InlineMath math="f" /> も原始再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">フィボナッチ数列のように直前の2項を使う定義も、この定理で原始再帰的と分かります。原始再帰関数はすべて、どの入力に対しても必ず値をもちます。計算できる関数はこれで尽きるのか、というのが次の節の問いです。</p>

            <ContentBox type="remark" title="繰り返しの回数が先に決まる">
                <p>原始再帰関数は、プログラムでいえば「回数を先に決めた繰り返し」だけで書ける関数です。<InlineMath math="f(\vec{x}, y)" /> の計算は <InlineMath math="h" /> をちょうど <InlineMath math="y" /> 回呼ぶので、停止することは作り方から分かります。条件が満たされるまで回し続ける繰り返しは、この枠の外にあります。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの道具は、第3章で論理式や証明を数に直すときにもそのまま使います。最後に要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始再帰関数は、基本関数から合成と原始再帰で作られる全域関数である。</li>
                    <li>論理演算、場合分け、有界な和・積・量化・最小化は原始再帰性を保つ。</li>
                    <li>有限列は素数のべきで1つの数に符号化でき、過去の値すべてを使う再帰も原始再帰的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
