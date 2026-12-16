import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function KernelAndImage() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                線形写像 <InlineMath math="f: V \to W" /> に対して、写像の振る舞いや構造を理解するための非常に重要な2つの部分空間が存在します。
                それが「<strong>核（Kernel）</strong>」と「<strong>像（Image）</strong>」です。<br />
                核は「原点に潰れてしまうものの集まり」、像は「実際に行き着く先全体の集まり」を表します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核（Ker）と像（Im）の定義</h2>

            <p className="leading-relaxed">
                線形写像によって零ベクトルへ移されるベクトルは、写像によって「つぶれてしまう」部分を表しています。まず、そのつぶれるベクトルの集まりに名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 （核 / Kernel）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> に対して、<InlineMath math="W" /> の零ベクトル <InlineMath math="\boldsymbol{0}_W" /> に移されるような <InlineMath math="V" /> の要素全体の集合を <InlineMath math="f" /> の<b>核</b>（またはカーネル）と呼び、<InlineMath math="\ker f" /> や <InlineMath math="\mathrm{Ker}(f)" /> で表す。
                </p>
                <BlockMath math="\ker f = \{ \boldsymbol{v} \in V \mid f(\boldsymbol{v}) = \boldsymbol{0}_W \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 （核の例）">
                <p>線形写像 <InlineMath math="f:\mathbb{R}^2\to\mathbb{R}" />、<InlineMath math="f(x,y)=x-y" /> の核は <InlineMath math="\{(x,y)\mid x-y=0\}=\{(t,t)\mid t\in\mathbb{R}\}" /> であり、<InlineMath math="\mathbb{R}^2" /> の直線 <InlineMath math="y=x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                核が「つぶれてしまうもの」を表していたのに対し、今度は「実際に行き着く先」に注目します。
            </p>


            <ContentBox type="definition" title="Definition 3.2-2 （像 / Image）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> によって、<InlineMath math="V" /> の元が実際に移る先となる <InlineMath math="W" /> の要素全体の集合を <InlineMath math="f" /> の<b>像</b>（またはイメージ）と呼び、<InlineMath math="\mathrm{Im}\, f" /> または <InlineMath math="\mathrm{Im}(f)" /> で表す。（値域と同義である）
                </p>
                <BlockMath math="\mathrm{Im}\, f = \{ f(\boldsymbol{v}) \in W \mid \boldsymbol{v} \in V \}" />
            </ContentBox>


            <ContentBox type="example" title="Example 3.2-2">
                <p>
                    線形写像 <InlineMath math="f: \mathbb{R}^3 \to \mathbb{R}^2" /> を次のように定義する。
                </p>
                <BlockMath math="f \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} x + y \\ y + z \end{pmatrix}" />
                <p>
                    このとき、核 <InlineMath math="\ker f" /> は <InlineMath math="x + y = 0" /> かつ <InlineMath math="y + z = 0" /> を満たすベクトル <InlineMath math="(x, y, z)" /> の集合である。
                    これより <InlineMath math="y = -x" />、<InlineMath math="z = -y = x" /> となるため、任意の <InlineMath math="t \in \mathbb{R}" /> を用いて次のように表される。
                </p>
                <BlockMath math="\ker f = \left\{ t \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix} \;\middle|\; t \in \mathbb{R} \right\}" />
                <p>
                    一方、像 <InlineMath math="\mathrm{Im}\, f" /> については、任意の <InlineMath math="\begin{pmatrix} a \\ b \end{pmatrix} \in \mathbb{R}^2" /> に対して <InlineMath math="f(a, 0, b) = \begin{pmatrix} a \\ b \end{pmatrix}" /> となるため、
                </p>
                <BlockMath math="\mathrm{Im}\, f = \mathbb{R}^2" />
                <p>
                    となり、この写像は全射であることが示される。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 （微分作用素の核と像）">
                <p><InlineMath math="D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 2}" />、<InlineMath math="D(p)=p'" /> について、<InlineMath math="p=a+bx+cx^2" /> のとき <InlineMath math="D(p)=b+2cx" /> である。<InlineMath math="D(p)=0" /> となるのは <InlineMath math="b=c=0" /> のときであり、<InlineMath math="\ker D" /> は定数関数全体 <InlineMath math="\{a\}" /> である。また像は <InlineMath math="\{b+2cx\}=\mathbb{R}[x]_{\leq 1}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>微分 <InlineMath math="D(p)=p'" /> の核と像。核は定数関数全体 <InlineMath math="\{a\}" /> であり、像は1次以下の多項式全体 <InlineMath math="\mathbb{R}[x]_{\leq 1}" /> である。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核と像は部分空間になる</h2>

            <p>
                <InlineMath math="\ker f" /> は <InlineMath math="V" /> の一部であり、<InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="W" /> の一部です。
                単なる集合ではなく、これらもまた線形空間（部分空間）となる性質を持っています。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 （核は部分空間）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> の核 <InlineMath math="\ker f" /> は、定義域 <InlineMath math="V" /> の部分空間である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                核が部分空間であることを、Theorem 1.3-1 の3条件で確認します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    部分空間の3条件を満たすことを確認する。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <strong>零ベクトルを含む：</strong><br />
                        Proposition 3.1-1 により <InlineMath math="f(\boldsymbol{0}_V) = \boldsymbol{0}_W" /> であるため、<InlineMath math="\boldsymbol{0}_V \in \ker f" />。
                    </li>
                    <li>
                        <strong>和について閉じている：</strong><br />
                        <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in \ker f" /> を任意にとる。つまり <InlineMath math="f(\boldsymbol{x}) = \boldsymbol{0}_W" /> かつ <InlineMath math="f(\boldsymbol{y}) = \boldsymbol{0}_W" />。<br />
                        <InlineMath math="f(\boldsymbol{x} + \boldsymbol{y}) = f(\boldsymbol{x}) + f(\boldsymbol{y}) = \boldsymbol{0}_W + \boldsymbol{0}_W = \boldsymbol{0}_W" /> となるので、<InlineMath math="\boldsymbol{x} + \boldsymbol{y} \in \ker f" />。
                    </li>
                    <li>
                        <strong>スカラー倍について閉じている：</strong><br />
                        <InlineMath math="\boldsymbol{x} \in \ker f" /> とスカラー <InlineMath math="c" /> に対して、<br />
                        <InlineMath math="f(c\boldsymbol{x}) = cf(\boldsymbol{x}) = c\boldsymbol{0}_W = \boldsymbol{0}_W" /> となるので、<InlineMath math="c\boldsymbol{x} \in \ker f" />。
                    </li>
                </ol>
                <p className="mt-2">以上より <InlineMath math="\ker f" /> は <InlineMath math="V" /> の部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                像についても、同様の主張が成り立ちます。
            </p>


            <ContentBox type="proposition" title="Proposition 3.2-2 （像は部分空間）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> の像 <InlineMath math="\mathrm{Im}\, f" /> は、値域 <InlineMath math="W" /> の部分空間である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                像についても、核と同じ方針で3条件を確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    同様に部分空間の3条件を確認する。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <strong>零ベクトルを含む：</strong><br />
                        <InlineMath math="\boldsymbol{0}_W = f(\boldsymbol{0}_V)" /> であるから、<InlineMath math="\boldsymbol{0}_W" /> はある <InlineMath math="V" /> の元の像として表せるため、<InlineMath math="\boldsymbol{0}_W \in \mathrm{Im}\, f" />。
                    </li>
                    <li>
                        <strong>和について閉じている：</strong><br />
                        <InlineMath math="\boldsymbol{w}_1, \boldsymbol{w}_2 \in \mathrm{Im}\, f" /> をとる。像の定義より、これらを写してくる <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2 \in V" /> が存在して <InlineMath math="f(\boldsymbol{v}_1) = \boldsymbol{w}_1" />、<InlineMath math="f(\boldsymbol{v}_2) = \boldsymbol{w}_2" /> となる。<br />
                        <InlineMath math="\boldsymbol{w}_1 + \boldsymbol{w}_2 = f(\boldsymbol{v}_1) + f(\boldsymbol{v}_2) = f(\boldsymbol{v}_1 + \boldsymbol{v}_2)" />。<InlineMath math="\boldsymbol{v}_1 + \boldsymbol{v}_2" /> は <InlineMath math="V" /> のベクトルであるため、<InlineMath math="\boldsymbol{w}_1 + \boldsymbol{w}_2" /> も像に含まれる。
                    </li>
                    <li>
                        <strong>スカラー倍について閉じている：</strong><br />
                        <InlineMath math="\boldsymbol{w} \in \mathrm{Im}\, f" /> に対して、ある <InlineMath math="\boldsymbol{v} \in V" /> が存在して <InlineMath math="\boldsymbol{w} = f(\boldsymbol{v})" />となる。<br />
                        任意のスカラー <InlineMath math="c" /> に対し、<InlineMath math="c\boldsymbol{w} = cf(\boldsymbol{v}) = f(c\boldsymbol{v})" />。<InlineMath math="c\boldsymbol{v} \in V" /> より <InlineMath math="c\boldsymbol{w}" /> も像に含まれる。
                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                像を具体的に求めるには、基底の像がどのように像を生成するかを知っておくと便利です。
            </p>


            <ContentBox type="proposition" title="Proposition 3.2-3 （像の生成系）">
                <p><InlineMath math="V" /> の基底を <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> とすると、<InlineMath math="\mathrm{Im}\,f=\mathrm{Span}\{f(\boldsymbol{v}_1),\dots,f(\boldsymbol{v}_n)\}" /> である。特に行列 <InlineMath math="A" /> による写像の像は、<InlineMath math="A" /> の列ベクトルのスパンに等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                任意のベクトルを基底で展開し、線形性を使うだけで示せます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\boldsymbol{v}=\sum c_i\boldsymbol{v}_i" /> に対し <InlineMath math="f(\boldsymbol{v})=\sum c_if(\boldsymbol{v}_i)" /> であるから、像の元は <InlineMath math="f(\boldsymbol{v}_i)" /> の線形結合である。逆に <InlineMath math="f(\boldsymbol{v}_i)" /> の線形結合は <InlineMath math="f" /> の線形性により <InlineMath math="f(\sum c_i\boldsymbol{v}_i)" /> の形に書け、像に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質を使って、具体的な写像の像を求めてみましょう。
            </p>


            <ContentBox type="example" title="Example 3.2-4 （像の計算）">
                <p>Example 3.2-2 の <InlineMath math="f(x,y,z)=(x+y,\,y+z)" /> について、<InlineMath math="f(\boldsymbol{e}_1)=(1,0)" />、<InlineMath math="f(\boldsymbol{e}_2)=(1,1)" />、<InlineMath math="f(\boldsymbol{e}_3)=(0,1)" /> である。<InlineMath math="(1,0)" /> と <InlineMath math="(0,1)" /> は <InlineMath math="\mathbb{R}^2" /> の基底であるから、<InlineMath math="\mathrm{Im}\,f=\mathbb{R}^2" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単射・全射との関係</h2>

            <p>
                全射・単射という写像の一般的な概念も、線形写像においては「核と像」を使って極めてシンプルに判定できます。<br />
                特に「単射性」が「核が零ベクトルのみか」に帰着される性質は非常に重要です。
            </p>

            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg my-6">
                <ul className="list-disc pl-5 space-y-2 text-sm">
                    <li><InlineMath math="f" /> が<strong>全射</strong>である <InlineMath math="\Leftrightarrow \mathrm{Im}\, f = W" /> （像が到達空間全体と一致する。これは定義そのもの）</li>
                </ul>
            </div>

            <ContentBox type="proposition" title="Proposition 3.2-4 （単射の判定条件）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> が<strong>単射</strong>（<InlineMath math="f(x)=f(y)" /> ならば必ず <InlineMath math="x=y" /> となる）であるための必要十分条件は、その核が零ベクトルのみからなることである。すなわち、
                </p>
                <BlockMath math="f \ \text{は単射} \iff \ker f = \{\boldsymbol{0}_V\}" />
            </ContentBox>

            <p className="leading-relaxed">
                単射性の判定が、核を調べるだけで済む理由を示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p className="font-bold"><InlineMath math="\Rightarrow" /> (単射ならば <InlineMath math="\ker f = \{\boldsymbol{0}_V\}" />) の証明：</p>
                <p>
                    <InlineMath math="\boldsymbol{v} \in \ker f" /> を任意にとると、核の定義から <InlineMath math="f(\boldsymbol{v}) = \boldsymbol{0}_W" /> である。<br />
                    また、線形写像の基本性質から <InlineMath math="f(\boldsymbol{0}_V) = \boldsymbol{0}_W" /> である。<br />
                    よって <InlineMath math="f(\boldsymbol{v}) = f(\boldsymbol{0}_V)" /> となるが、<InlineMath math="f" /> は単射であると仮定しているため、行き先が等しいなら元のベクトルも等しくなければならない。
                    ゆえに <InlineMath math="\boldsymbol{v} = \boldsymbol{0}_V" />。したがって核の要素は <InlineMath math="\boldsymbol{0}_V" /> のみである。
                </p>

                <p className="font-bold mt-4"><InlineMath math="\Leftarrow" /> (<InlineMath math="\ker f = \{\boldsymbol{0}_V\}" /> ならば単射) の証明：</p>
                <p>
                    <InlineMath math="V" /> のベクトル <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> が <InlineMath math="f(\boldsymbol{x}) = f(\boldsymbol{y})" /> を満たすと仮定する。このとき単射であることを示すには、<InlineMath math="\boldsymbol{x} = \boldsymbol{y}" /> が導ければよい。<br />
                    両辺から <InlineMath math="f(\boldsymbol{y})" /> を引くと、<InlineMath math="f(\boldsymbol{x}) - f(\boldsymbol{y}) = \boldsymbol{0}_W" />。<br />
                    線形写像の性質を用いてまとめる（加法性と斉次性）と、
                </p>
                <BlockMath math="f(\boldsymbol{x} - \boldsymbol{y}) = \boldsymbol{0}_W" />
                <p>
                    となる。これはベクトル <InlineMath math="\boldsymbol{x} - \boldsymbol{y}" /> が <InlineMath math="f" /> の核に属していること（<InlineMath math="\boldsymbol{x} - \boldsymbol{y} \in \ker f" />）を意味する。<br />
                    いま、仮定から <InlineMath math="\ker f = \{\boldsymbol{0}_V\}" /> であるため、<InlineMath math="\boldsymbol{x} - \boldsymbol{y} = \boldsymbol{0}_V" /> でなければならない。ゆえに <InlineMath math="\boldsymbol{x} = \boldsymbol{y}" />。<br />
                    したがって <InlineMath math="f" /> は単射である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Proposition 3.2-4 を用いると、方程式を解くことなく核の次元や構成要素を見るだけで単射性が判定できます。
            </p>

            <ContentBox type="example" title="Example 3.2-5 （単射・全射の判定）">
                <p>Example 3.2-2 の <InlineMath math="f" /> は <InlineMath math="\ker f=\mathrm{Span}\{(1,-1,1)\}\neq\{\boldsymbol{0}\}" /> であるから単射でなく、<InlineMath math="\mathrm{Im}\,f=\mathbb{R}^2" /> であるから全射である。一方 <InlineMath math="g(x,y)=(x+y,\,x-y)" /> は、<InlineMath math="g(x,y)=(0,0)" /> から <InlineMath math="x+y=0" />、<InlineMath math="x-y=0" /> より <InlineMath math="x=y=0" /> となり <InlineMath math="\ker g=\{\boldsymbol{0}\}" /> であるから、Proposition 3.2-4 により単射である。</p>
            </ContentBox>


            <p className="leading-relaxed">
                核と像は抽象的に定義しましたが、行列で表された線形写像では、どちらも連立1次方程式の言葉で読み直せます。
            </p>

            <ContentBox type="remark" title="核・像と連立1次方程式">
                <p>
                    <InlineMath math="m \times n" /> 行列 <InlineMath math="A" /> が定める線形写像 <InlineMath math="f(\boldsymbol{x}) = A\boldsymbol{x}" /> を考えます。核 <InlineMath math="\ker f" /> は、斉次方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> の解全体です。像 <InlineMath math="\mathrm{Im}\,f" /> は、方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{b}" /> が解をもつような <InlineMath math="\boldsymbol{b}" /> 全体で、<InlineMath math="A" /> の列ベクトルが生成する部分空間（列空間）に一致します。
                </p>
                <p className="mt-2">
                    また、<InlineMath math="A\boldsymbol{x} = \boldsymbol{b}" /> の解 <InlineMath math="\boldsymbol{x}_0" /> を1つ見つければ、解全体は <InlineMath math="\boldsymbol{x}_0 + \ker f" /> と書けます。したがって、核が <InlineMath math="\{\boldsymbol{0}\}" /> であること（単射であること）は、解があれば1つしかないことと同じです。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「核と像」の内容を、次にまとめます。続く §3.3 では「次元定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写して <InlineMath math="\boldsymbol{0}" /> になる元の集まりを<strong>核（Ker）</strong>、写った先全体の集まりを<strong>像（Im）</strong>という（Definition 3.2-1, 3.2-2）。</li>
                    <li>核は定義域側の部分空間となり、像は値域（行き先）側の部分空間となる（Proposition 3.2-1, 3.2-2）。</li>
                    <li>ある線形写像が<strong>単射</strong>であるかどうかは、核に <InlineMath math="\boldsymbol{0}" /> 以外のベクトルが含まれていないかをチェックするだけで判定できる（Proposition 3.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
