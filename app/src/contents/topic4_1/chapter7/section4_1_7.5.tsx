import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RieszRepresentation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ヒルベルト空間では、どの有界線形汎関数も、あるベクトルとの内積で表せます。つまり双対空間は空間自身と同一視できます。このリースの表現定理は、作用素の随伴を定義し、偏微分方程式の弱解を構成する基礎になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現定理</h2>
            <p className="leading-relaxed">内積 <InlineMath math="x \mapsto \langle x, y\rangle" /> は、コーシー＝シュワルツの不等式より有界線形汎関数です。逆がすべてを尽くすことを示します。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (リースの表現定理)">
                <p><InlineMath math="H" /> をヒルベルト空間とする。任意の <InlineMath math="\varphi \in H^\ast" /> に対して</p>
                <BlockMath math="\varphi(x) = \langle x, y\rangle \quad (x \in H)" />
                <p>を満たす <InlineMath math="y \in H" /> がただ1つ存在し、</p>
                <BlockMath math="\|\varphi\| = \|y\|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi = 0" /> なら <InlineMath math="y = 0" /> とする。<InlineMath math="\varphi \ne 0" /> のとき、<InlineMath math="M = \mathrm{Ker}\,\varphi" /> は閉部分空間で <InlineMath math="M \ne H" /> なので、単位ベクトル <InlineMath math="z \in M^\perp" /> がある。任意の <InlineMath math="x" /> に対し <InlineMath math="\varphi(x)z - \varphi(z)x \in M" /> だから、<InlineMath math="z" /> との内積をとると</p>
                <BlockMath math="\varphi(x) - \varphi(z)\langle x, z\rangle = 0" />
                <p>である。よって <InlineMath math="y = \overline{\varphi(z)}\,z" /> とすればよい。一意性は、<InlineMath math="\langle x, y - y'\rangle = 0" /> に <InlineMath math="x = y - y'" /> を代入すればわかる。ノルムは、<InlineMath math="|\varphi(x)| \le \|y\|\,\|x\|" /> と <InlineMath math="\varphi(y) = \|y\|^2" /> から <InlineMath math="\|\varphi\| = \|y\|" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">対応 <InlineMath math="y \mapsto \varphi_y = \langle \cdot, y\rangle" /> は <InlineMath math="H" /> から <InlineMath math="H^\ast" /> への全単射な等長写像ですが、<InlineMath math="\varphi_{\alpha y} = \overline{\alpha}\varphi_y" /> なので共役線形です。実の場合は線形な同型になります。</p>

            <ContentBox type="example" title={<span>Example 7.5-1 (<InlineMath math="L^2" /> 上の汎関数)</span>}>
                <p><InlineMath math="L^2(0,1)" /> 上の <InlineMath math="\displaystyle \varphi(f) = \int_0^{1/2} f\,dt" /> は、<InlineMath math="g = 1_{(0,1/2)}" /> との内積であり、<InlineMath math="\|\varphi\| = \|g\| = 1/\sqrt{2}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">表現できるのは有界な汎関数に限ります。次の例は、定義域の取り方で有界性が変わることを示します。</p>

            <ContentBox type="example" title="Example 7.5-2 (点での値)">
                <p><InlineMath math="L^2(0,1)" /> の連続関数に対する <InlineMath math="f \mapsto f(1/2)" /> は <InlineMath math="L^2" /> ノルムで有界でないので、表現する関数はない。一方 <InlineMath math="H^1(0,1)" /> では、<InlineMath math="\displaystyle f(1/2) = f(s) + \int_s^{1/2} f'" /> を <InlineMath math="s" /> で積分すると <InlineMath math="|f(1/2)| \le \|f\|_2 + \|f'\|_2 \le \sqrt2\,\|f\|_{H^1}" /> となるので有界であり、リースの定理により <InlineMath math="f(1/2) = \langle f, k\rangle_{H^1}" /> となる <InlineMath math="k \in H^1" /> がある。このように点での値を表す関数をもつ空間を<b>再生核ヒルベルト空間（reproducing kernel Hilbert space）</b>という。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対と弱収束</h2>
            <p className="leading-relaxed">表現定理により、ヒルベルト空間の弱収束は内積で書けます。</p>

            <ContentBox type="corollary" title="Corollary 7.5-1 (反射性と弱点列コンパクト性)">
                <p>ヒルベルト空間 <InlineMath math="H" /> は反射的である。また <InlineMath math="x_n \rightharpoonup x" /> はすべての <InlineMath math="y" /> で <InlineMath math="\langle x_n, y\rangle \to \langle x, y\rangle" /> となることと同値で、<InlineMath math="H" /> の有界列は弱収束する部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H^\ast" /> は内積 <InlineMath math="\langle \varphi_y, \varphi_z\rangle = \langle z, y\rangle" /> によりヒルベルト空間である。<InlineMath math="\Phi \in H^{\ast\ast}" /> にリースの定理を使うと、ある <InlineMath math="x" /> があって <InlineMath math="\Phi(\varphi_y) = \langle \varphi_y, \varphi_x\rangle = \langle x, y\rangle = \varphi_y(x)" /> となる。よって <InlineMath math="\Phi = Jx" /> である。弱収束の言い換えは表現定理による。有界列についての主張は Theorem 5.4-4 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ノルム収束しない弱収束列の典型例を挙げます。</p>

            <ContentBox type="example" title="Example 7.5-3 (正規直交列の弱極限)">
                <p>無限次元ヒルベルト空間の正規直交列 <InlineMath math="(e_n)" /> は <InlineMath math="0" /> に弱収束するが、<InlineMath math="\|e_n\| = 1" /> なのでノルム収束しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラックス＝ミルグラムの定理</h2>
            <p className="leading-relaxed">内積でない双線形な形式にも、表現定理を拡張できます。楕円型方程式の弱解の存在を示す標準的な道具です。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (有界で強圧的な準双線形形式)">
                <p><InlineMath math="a : H \times H \to \mathbb{K}" /> が第1変数について線形、第2変数について共役線形であるとする。定数 <InlineMath math="M, c > 0" /> があって</p>
                <BlockMath math="\begin{aligned} |a(u,v)| &\le M\|u\|\,\|v\|, \\ \mathrm{Re}\,a(u,u) &\ge c\|u\|^2 \end{aligned}" />
                <p>が成り立つとき、<InlineMath math="a" /> は<b>有界（bounded）</b>かつ<b>強圧的（coercive）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-4 (内積と重み)">
                <p><InlineMath math="L^2(\mu)" /> で <InlineMath math="0 < c \le p \le M" /> を満たす可測関数 <InlineMath math="p" /> をとると、<InlineMath math="a(u,v) = \int p\,u\overline{v}\,d\mu" /> は有界で強圧的である。</p>
            </ContentBox>
            <p className="leading-relaxed">このような形式に対して、次の定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 7.5-2 (ラックス＝ミルグラムの定理)">
                <p><InlineMath math="a" /> が有界かつ強圧的ならば、任意の <InlineMath math="\varphi \in H^\ast" /> に対して</p>
                <BlockMath math="a(u, v) = \overline{\varphi(v)} \quad (v \in H)" />
                <p>を満たす <InlineMath math="u \in H" /> がただ1つ存在し、</p>
                <BlockMath math="\|u\| \le \|\varphi\|/c" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="u" /> に対し <InlineMath math="v \mapsto \overline{a(u,v)}" /> は有界線形汎関数なので、リースの定理より <InlineMath math="a(u,v) = \langle Au, v\rangle" /> となる <InlineMath math="Au \in H" /> がある。<InlineMath math="A" /> は線形で <InlineMath math="\|A\| \le M" /> である。強圧性より</p>
                <BlockMath math="c\|u\|^2 \le \mathrm{Re}\,\langle Au, u\rangle \le \|Au\|\,\|u\|" />
                <p>なので <InlineMath math="\|Au\| \ge c\|u\|" /> となる。よって <InlineMath math="A" /> は単射で値域は閉である。値域に直交する <InlineMath math="w" /> は <InlineMath math="0 = \mathrm{Re}\,\langle Aw, w\rangle \ge c\|w\|^2" /> より <InlineMath math="0" /> だから、<InlineMath math="A" /> は全射である。<InlineMath math="\varphi(v) = \langle v, f\rangle" /> となる <InlineMath math="f" /> に対し <InlineMath math="u = A^{-1}f" /> とすれば <InlineMath math="a(u,v) = \langle f, v\rangle = \overline{\varphi(v)}" /> であり、<InlineMath math="\|u\| \le \|f\|/c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分方程式への使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 7.5-5 (境界値問題の弱解)">
                <p>実の <InlineMath math="H^1_0(0,1) = \{u \in H^1(0,1) \mid u(0) = u(1) = 0\}" /> で <InlineMath math="\displaystyle a(u,v) = \int_0^1 (u'v' + uv)" /> は <InlineMath math="H^1" /> の内積そのものである。<InlineMath math="f \in L^2" /> に対し <InlineMath math="a(u,v) = \int fv" /> を満たす <InlineMath math="u" /> がただ1つあり、これが <InlineMath math="-u'' + u = f" />、<InlineMath math="u(0)=u(1)=0" /> の弱解である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ディラックの記法">
                <p>物理学では、ベクトルを<b>ケット</b> <InlineMath math="|\psi\rangle" />、汎関数を<b>ブラ</b> <InlineMath math="\langle\varphi|" /> と書きます。リースの定理は、ブラとケットが1対1に対応することを保証します。ただし物理学の内積 <InlineMath math="\langle\varphi|\psi\rangle" /> は第2変数について線形なので、本書の記法では <InlineMath math="\langle\psi, \varphi\rangle" /> にあたります。作用素 <InlineMath math="|u\rangle\langle v|" /> は <InlineMath math="x \mapsto \langle x, v\rangle u" /> を表します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界線形汎関数は <InlineMath math="\varphi(x) = \langle x,y\rangle" /> の形にただ1通りに表される（Theorem 7.5-1）。</li>
                    <li>ヒルベルト空間は反射的で、有界列は弱収束部分列をもつ（Corollary 7.5-1）。</li>
                    <li>有界で強圧的な形式には、ラックス＝ミルグラムの定理が使える（Theorem 7.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
