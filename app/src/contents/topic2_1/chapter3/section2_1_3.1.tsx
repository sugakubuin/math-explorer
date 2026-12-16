import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function DefinitionOfLinearMap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前章までは、ベクトル空間そのものの性質（基底、次元など）について詳しく見てきました。
                本章からは、2つのベクトル空間の間を結ぶ「写像（関数）」について考えます。
                特に、ベクトル空間の構造（和とスカラー倍）を壊さずに別世界へ移す特別な写像、<strong>線形写像（Linear Transformation / Linear Map）</strong>を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形写像の定義</h2>

            <p>
                ベクトル空間で許されている演算は「ベクトルの和」と「スカラー倍」の2つのみです。
                「ベクトルを足してから写す」ことと、「写してから足す」ことが一致し、同様に「スカラー倍してから写す」ことと「写してからスカラー倍する」ことが一致するような写像を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 （線形写像 / Linear Transformation）">
                <p>
                    同じスカラー体 <InlineMath math="K" /> 上のベクトル空間 <InlineMath math="V" /> と <InlineMath math="W" /> について、写像 <InlineMath math="f: V \to W" /> が以下の2つの条件を満たすとき、<InlineMath math="f" /> は<b>線形写像</b>（または<b>線形変換</b>）であるという。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-4">
                    <li>
                        <b>加法性（Additivity）：</b><br />
                        任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> に対し、
                        <BlockMath math="f(\boldsymbol{x} + \boldsymbol{y}) = f(\boldsymbol{x}) + f(\boldsymbol{y})" />
                    </li>
                    <li>
                        <b>斉次性（Homogeneity）：</b><br />
                        任意の <InlineMath math="\boldsymbol{x} \in V" /> と任意のスカラー <InlineMath math="c \in K" /> に対し、
                        <BlockMath math="f(c\boldsymbol{x}) = c f(\boldsymbol{x})" />
                    </li>
                </ol>
                <p className="mt-4 text-sm">
                    ※ これら2つの条件をまとめて、「任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> とスカラー <InlineMath math="c, d \in K" /> について <InlineMath math="f(c\boldsymbol{x} + d\boldsymbol{y}) = c f(\boldsymbol{x}) + d f(\boldsymbol{y})" /> が成り立つ」と1つの条件で定義することも多い。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 （行列による写像）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\0&1\end{pmatrix}" /> に対し <InlineMath math="f(\boldsymbol{x})=A\boldsymbol{x}" /> は線形写像である。行列積の分配法則 <InlineMath math="A(\boldsymbol{u}+\boldsymbol{v})=A\boldsymbol{u}+A\boldsymbol{v}" /> と <InlineMath math="A(c\boldsymbol{u})=cA\boldsymbol{u}" /> から一般に成り立つ。具体的には <InlineMath math="\boldsymbol{u}=(1,0)" />、<InlineMath math="\boldsymbol{v}=(0,1)" /> で <InlineMath math="f(\boldsymbol{u})=(1,0)" />、<InlineMath math="f(\boldsymbol{v})=(2,1)" />、<InlineMath math="f(\boldsymbol{u}+\boldsymbol{v})=A(1,1)^T=(3,1)=f(\boldsymbol{u})+f(\boldsymbol{v})" /> であり、<InlineMath math="f(3\boldsymbol{u})=(3,0)=3f(\boldsymbol{u})" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 （微分作用素）">
                <p><InlineMath math="D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}" />、<InlineMath math="D(p)=p'" /> は、微分の線形性 <InlineMath math="(p+q)'=p'+q'" />、<InlineMath math="(cp)'=cp'" /> により線形写像である。たとえば <InlineMath math="D(x^2+3x)=2x+3=D(x^2)+D(3x)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 （積分作用素）">
                <p><InlineMath math="I:C[0,1]\to\mathbb{R}" />、<InlineMath math="\displaystyle I(f)=\int_0^1 f(x)\,dx" /> は、積分の線形性により線形写像である。たとえば <InlineMath math="I(x^2)=1/3" />、<InlineMath math="I(x)=1/2" /> であるから、<InlineMath math="I(2x+3x^2)=2\cdot\frac{1}{2}+3\cdot\frac{1}{3}=2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形でない写像の例</h2>

            <p className="leading-relaxed">
                線形写像ではない例も見ておきましょう。線形性の2つの条件のうち、どちらか一方でも破れていれば、線形写像ではありません。
            </p>

            <ContentBox type="example" title="Example 3.1-4 （平行移動）">
                <p><InlineMath math="f:\mathbb{R}\to\mathbb{R}" />、<InlineMath math="f(x)=x+1" /> は、<InlineMath math="f(0)=1\neq 0" /> であり零ベクトルを零ベクトルに移さない。線形写像は <InlineMath math="f(\boldsymbol{0})=\boldsymbol{0}" /> を満たすので（Proposition 3.1-1）、<InlineMath math="f" /> は線形でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-5 （2乗写像）">
                <p><InlineMath math="f:\mathbb{R}\to\mathbb{R}" />、<InlineMath math="f(x)=x^2" /> は <InlineMath math="f(1+1)=4" /> であるのに対し <InlineMath math="f(1)+f(1)=2" /> であり、加法性 <InlineMath math="f(u+v)=f(u)+f(v)" /> が成り立たないので線形でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な性質</h2>

            <p>
                線形写像は、ベクトル空間の「原点（零ベクトル）」を必ず相手の空間の「原点」へ移すという重要な性質を持ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 （基本性質：零ベクトルの保存など）">
                <p>
                    <InlineMath math="f: V \to W" /> を線形写像とする。このとき、以下の性質が成り立つ。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="f(\boldsymbol{0}_V) = \boldsymbol{0}_W" /> （零ベクトルは零ベクトルに移る）</li>
                    <li><InlineMath math="f(-\boldsymbol{x}) = -f(\boldsymbol{x})" /> （逆元は逆元に移る）</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                零ベクトルが零ベクトルに移ることは、線形写像であるための必要条件になります。Proposition 3.1-1 を、定義の2つの条件だけから導きます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>性質 1 を示す。<InlineMath math="\boldsymbol{0}_V+\boldsymbol{0}_V=\boldsymbol{0}_V" /> の両辺を <InlineMath math="f" /> で写すと、加法性より <InlineMath math="f(\boldsymbol{0}_V)=f(\boldsymbol{0}_V)+f(\boldsymbol{0}_V)" /> である。両辺に <InlineMath math="W" /> における <InlineMath math="-f(\boldsymbol{0}_V)" /> を加えると <InlineMath math="\boldsymbol{0}_W=f(\boldsymbol{0}_V)" /> を得る。</p>
                <p className="mt-2">性質 2 を示す。Proposition 1.1-1 の性質 4 より <InlineMath math="-\boldsymbol{x}=(-1)\boldsymbol{x}" /> であり、斉次性より <InlineMath math="f(-\boldsymbol{x})=f((-1)\boldsymbol{x})=(-1)f(\boldsymbol{x})=-f(\boldsymbol{x})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.1-1 を使って、線形写像が基底の像で決まることを具体的に見てみましょう。
            </p>


            <ContentBox type="example" title="Example 3.1-6 （基底の像による決定）">
                <p><InlineMath math="f:\mathbb{R}^2\to\mathbb{R}^2" /> が線形で <InlineMath math="f(\boldsymbol{e}_1)=(1,2)" />、<InlineMath math="f(\boldsymbol{e}_2)=(0,1)" /> を満たすとする。<InlineMath math="(3,-2)=3\boldsymbol{e}_1-2\boldsymbol{e}_2" /> であるから <InlineMath math="f(3,-2)=3(1,2)-2(0,1)=(3,4)" /> と計算できる。基底の像が決まれば線形写像は一意に決まる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形写像どうしは合成できます。このとき、合成した写像も線形写像になります。
            </p>


            <ContentBox type="proposition" title="Proposition 3.1-2 （線形写像の合成）">
                <p>線形写像 <InlineMath math="f:U\to V" /> と <InlineMath math="g:V\to W" /> の合成 <InlineMath math="g\circ f:U\to W" /> は線形写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                合成の線形性は、2つの写像の線形性を順に適用するだけで得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(g\circ f)(\boldsymbol{u}+\boldsymbol{v})=g(f(\boldsymbol{u})+f(\boldsymbol{v}))=g(f(\boldsymbol{u}))+g(f(\boldsymbol{v}))" /> と、<InlineMath math="(g\circ f)(c\boldsymbol{u})=g(cf(\boldsymbol{u}))=cg(f(\boldsymbol{u}))" /> により、加法性と斉次性を順に確認できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                行列で定まる写像の合成を、具体的に計算してみます。
            </p>


            <ContentBox type="example" title="Example 3.1-7 （行列写像の合成）">
                <p><InlineMath math="f(\boldsymbol{x})=A\boldsymbol{x}" />（<InlineMath math="A" /> は Example 3.1-1 の行列）、<InlineMath math="g(\boldsymbol{y})=B\boldsymbol{y}" />（<InlineMath math="B=\begin{pmatrix}0&1\\1&0\end{pmatrix}" />）とすると、<InlineMath math="g\circ f(\boldsymbol{x})=BA\boldsymbol{x}" /> であり <InlineMath math="BA=\begin{pmatrix}0&1\\1&2\end{pmatrix}" /> である。<InlineMath math="\boldsymbol{x}=(1,0)^T" /> で <InlineMath math="f=(1,0)^T" />、<InlineMath math="g(f(\boldsymbol{x}))=(0,1)^T" /> となり、<InlineMath math="BA\boldsymbol{x}=(0,1)^T" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容を、幾何学的な見方から補足します。
            </p>



            <ContentBox type="remark" title="線形写像の幾何学的イメージ">
                <p>線形写像は原点を原点に写し、直線や平面を直線や平面（またはそれらがつぶれたもの）に写す変換です。回転、拡大、射影、せん断などはいずれも線形写像の例です。一方、平行移動 <InlineMath math="\boldsymbol{x}\mapsto\boldsymbol{x}+\boldsymbol{b}" />（<InlineMath math="\boldsymbol{b}\neq\boldsymbol{0}" />）は原点を動かしてしまうので線形写像ではありません。この点は Proposition 3.1-1 から確かめられます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「線形写像の定義と例」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「核と像」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>「和を写したもの」が「写したものの和」になり、「スカラー倍を写したもの」が「写したもののスカラー倍」になる写像を<strong>線形写像</strong>と呼ぶ（Definition 3.1-1）。</li>
                    <li>行列の掛け算や、微積分操作も線形写像の一種であるとみなせる（Example 3.1-1）。</li>
                    <li>線形写像は、必ず定義域側の零ベクトルを値域側の零ベクトルに写す特徴をもつ（Proposition 3.1-1）。逆に言えば、原点を原点に移さない写像（例：<InlineMath math="f(x) = x + 1" />）は線形写像にはならない。</li>
                    <li>線形写像の合成は再び線形写像であり、行列写像では合成が行列の積に対応する（Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
