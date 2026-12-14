import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TorsionPoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">群 <InlineMath math="E \cong \mathbb{C}/\Lambda" /> の中で、何倍かすると <InlineMath math="O" /> になる点を調べます。解析的には格子の細分にすぎませんが、代数的には高次方程式の解になり、整数論と深く結びつきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円周の場合、<InlineMath math="n" /> 倍して単位元になる点は、<InlineMath math="1" /> の <InlineMath math="n" /> 乗根でした。これを調べることは円分体の理論につながります。楕円曲線の等分点は、その2次元版にあたります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">等分点</h2>

            <ContentBox type="definition" title="Definition 5.5-1 (等分点)">
                <p>正の整数 <InlineMath math="n" /> に対し、次の部分群の元を<b><InlineMath math="n" /> 等分点（<InlineMath math="n" />-torsion point）</b>という。</p>
                <BlockMath math="E[n] = \{P \in E : nP = O\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (2等分点)">
                <p><InlineMath math="2P = O" /> は <InlineMath math="P = -P" /> と同値で、<InlineMath math="-(x, y) = (x, -y)" /> だから <InlineMath math="y = 0" /> である。よって <InlineMath math="E[2] = \{O, (e_1, 0), (e_2, 0), (e_3, 0)\}" /> で、位数 <InlineMath math="4" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">解析的な表示を使うと、構造はただちに決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (等分点の構造)">
                <p>次の群の同型が成り立つ。とくに <InlineMath math="E[n]" /> の位数は <InlineMath math="n^2" /> である。</p>
                <BlockMath math="E[n] \cong (\mathbb{Z}/n\mathbb{Z})^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E \cong \mathbb{C}/\Lambda" /> の下で、<InlineMath math="nz \in \Lambda" /> は <InlineMath math="z \in \frac1n\Lambda" /> と同値である。よって</p>
                <BlockMath math="E[n] \cong \tfrac1n\Lambda/\Lambda \cong \Lambda/n\Lambda" />
                <p>である。<InlineMath math="\Lambda \cong \mathbb{Z}^2" /> だから <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^2" /> に同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3等分点は、曲線の幾何学的な特徴をもつ点です。</p>

            <ContentBox type="example" title="Example 5.5-2 (3等分点)">
                <p><InlineMath math="3P = O" /> は <InlineMath math="2P = -P" />、すなわち <InlineMath math="x(2P) = x(P)" />（<InlineMath math="P \ne O" />）である。Corollary 5.3-2 を使うと、<InlineMath math="x = x(P)" /> は次の方程式を満たす。</p>
                <BlockMath math="3x^4 - \frac32g_2x^2 - 3g_3x - \frac{g_2^2}{16} = 0" />
                <p>4つの根のそれぞれに2点があり、<InlineMath math="O" /> と合わせて <InlineMath math="9" /> 点となる。これらは曲線の変曲点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">点の個数と群の形がわかったので、次に、座標がどのような数になるかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">等分体</h2>
            <p className="leading-relaxed">以下、<InlineMath math="g_2, g_3" /> が <InlineMath math="\mathbb{C}" /> の部分体 <InlineMath math="F" /> に属するとします。</p>

            <ContentBox type="definition" title={<span>Definition 5.5-2 (<InlineMath math="n" /> 等分体)</span>}>
                <p><InlineMath math="E[n]" /> の <InlineMath math="O" /> 以外のすべての点の座標を <InlineMath math="F" /> に添加した体を、<b><InlineMath math="n" /> 等分体</b>といい、<InlineMath math="F(E[n])" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 (2等分体)">
                <p><InlineMath math="F(E[2])" /> は、<InlineMath math="4x^3 - g_2x - g_3" /> の分解体である。たとえば <InlineMath math="y^2 = 4x^3 - 4x" /> では根がすべて有理数なので <InlineMath math="\mathbb{Q}(E[2]) = \mathbb{Q}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">等分体の対称性を述べるために、体の自己同型の言葉を用意します。以下の体はすべて <InlineMath math="\mathbb{C}" /> の部分体です。複素数 <InlineMath math="a" /> が <InlineMath math="F" /> 係数の <InlineMath math="0" /> でない多項式の根であるとき、<InlineMath math="a" /> は <InlineMath math="F" /> 上代数的であるといい、そうでないとき超越的であるといいます。<InlineMath math="F" /> の各元を固定する <InlineMath math="\mathbb{C}" /> の体の自己同型の全体を <InlineMath math="\mathrm{Aut}(\mathbb{C}/F)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 5.5-3 (ガロア拡大とガロア群)">
                <p><InlineMath math="F" /> 上代数的な有限個の数を <InlineMath math="F" /> に添加した体 <InlineMath math="L" /> が、すべての <InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{C}/F)" /> に対して</p>
                <BlockMath math="\sigma(L) = L" />
                <p>を満たすとき、<InlineMath math="L" /> を <InlineMath math="F" /> の<b>有限次ガロア拡大</b>という。このとき <InlineMath math="\sigma" /> の <InlineMath math="L" /> への制限の全体がなす群を<b>ガロア群</b>といい、<InlineMath math="\mathrm{Gal}(L/F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-4 (2次の拡大)">
                <p><InlineMath math="L = \mathbb{Q}(\sqrt2)" /> では、<InlineMath math="\sigma(\sqrt2)" /> は <InlineMath math="x^2 = 2" /> の根なので <InlineMath math="\pm\sqrt2" /> である。よって <InlineMath math="\sigma(L) = L" /> となる。<InlineMath math="\sqrt2" /> を <InlineMath math="-\sqrt2" /> に移す自己同型もあるので、ガロア群の位数は <InlineMath math="2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">数が代数的かどうかは、自己同型による行き先の個数で判定できます。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (行き先が有限個なら代数的)">
                <p>複素数 <InlineMath math="a" /> に対し、集合 <InlineMath math="\{\sigma(a) : \sigma \in \mathrm{Aut}(\mathbb{C}/F)\}" /> が有限ならば、<InlineMath math="a" /> は <InlineMath math="F" /> 上代数的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="a" /> が <InlineMath math="F" /> 上超越的だとする。ツォルンの補題により、<InlineMath math="a" /> を含み、<InlineMath math="F" /> 上代数的に独立（元の間に <InlineMath math="F" /> 係数の多項式の関係がない）で、<InlineMath math="\mathbb{C}" /> のすべての元が <InlineMath math="F(B)" /> 上代数的となる集合 <InlineMath math="B" /> がとれる。整数 <InlineMath math="m" /> に対し、<InlineMath math="a" /> を <InlineMath math="a + m" /> に移して <InlineMath math="B" /> の他の元を固定する対応は、<InlineMath math="F(B)" /> の自己同型を定める。<InlineMath math="\mathbb{C}" /> は <InlineMath math="F(B)" /> の代数閉包なので、これは <InlineMath math="\mathbb{C}" /> の自己同型に延長できる（延長にもツォルンの補題を使う）。よって <InlineMath math="a" /> の行き先は無限個になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法の公式の係数が <InlineMath math="F" /> にあることから、次の定理が成り立ちます。ここで <InlineMath math="\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})" /> は、成分が <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の元で行列式が可逆な2次行列の群です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (ガロア表現)">
                <p><InlineMath math="F(E[n])" /> は <InlineMath math="F" /> の有限次ガロア拡大で、ガロア群は <InlineMath math="\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})" /> の部分群に同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{C}/F)" /> は曲線の点を曲線の点に移す。加法は係数が <InlineMath math="F" /> の有理式なので <InlineMath math="\sigma(P + Q) = \sigma P + \sigma Q" /> である。よって <InlineMath math="\sigma" /> は有限集合 <InlineMath math="E[n]" /> を保つ。したがって各座標の行き先は有限個で、Lemma 5.5-1 より座標は <InlineMath math="F" /> 上代数的である。また <InlineMath math="\sigma" /> は <InlineMath math="F(E[n])" /> を自分自身に移すので、これは有限次ガロア拡大である。<InlineMath math="\sigma" /> の <InlineMath math="E[n]" /> への作用は群の自己同型で、Theorem 5.5-1 より <InlineMath math="\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})" /> の元で表される。<InlineMath math="E[n]" /> の点をすべて固定する <InlineMath math="\sigma" /> は <InlineMath math="F(E[n])" /> 上で恒等なので、この対応は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解析的に定義した点の座標が、代数的な数であることがわかりました。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (2等分体のガロア群)">
                <p><InlineMath math="\mathrm{Gal}(F(E[2])/F)" /> の位数は <InlineMath math="6" /> の約数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{GL}_2(\mathbb{Z}/2\mathbb{Z})" /> の位数は <InlineMath math="6" /> である。Theorem 5.5-2 とラグランジュの定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このように、解析的な表示は点の個数や群の形を与え、代数的な公式は座標がどの体に入るかを与えます。2つの見方を往復することが重要です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="整数論への入口">
                <p>素数 <InlineMath math="\ell" /> のべきの等分点をすべてまとめると、<InlineMath math="\mathbb{Q}" /> の絶対ガロア群の2次元表現が得られます。この表現は、素数ごとの曲線の点の個数を記録しており、現代の整数論の中心的な対象です。フェルマーの最終定理の証明も、この表現の研究を通じて行われました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="nP = O" /> となる点の群を <InlineMath math="E[n]" /> という（Definition 5.5-1）。</li>
                    <li><InlineMath math="E[n] \cong (\mathbb{Z}/n\mathbb{Z})^2" /> である（Theorem 5.5-1）。</li>
                    <li><InlineMath math="n" /> 等分体はガロア拡大で、ガロア群は <InlineMath math="\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})" /> に埋め込まれる（Definition 5.5-2、Theorem 5.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
