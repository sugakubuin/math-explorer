import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComplexMultiplication() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円曲線には、整数倍という自己準同型が必ずあります。まれに、それ以外の複素数倍も格子を保つことがあります。この現象を虚数乗法といい、虚2次体の数論と深く結びつきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己準同型環</h2>

            <ContentBox type="definition" title="Definition 8.4-1 (虚数乗法)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> の <InlineMath math="O" /> を保つ正則な自己準同型の全体は、次の環と同一視できる。</p>
                <BlockMath math="\mathrm{End}(\Lambda) = \{\alpha \in \mathbb{C} : \alpha\Lambda \subset \Lambda\}" />
                <p>これが <InlineMath math="\mathbb{Z}" /> より大きいとき、曲線は<b>虚数乗法（complex multiplication, CM）</b>をもつという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (正方格子)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + i\mathbb{Z}" /> では <InlineMath math="\mathrm{End}(\Lambda) = \mathbb{Z}[i]" /> である。曲線 <InlineMath math="y^2 = 4x^3 - 4x" /> では、<InlineMath math="i" /> 倍は <InlineMath math="(x, y) \mapsto (-x, iy)" /> という写像になる。</p>
            </ContentBox>
            <p className="leading-relaxed">自己準同型環がどのようなものかは、完全に決まります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (自己準同型環の分類)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + \tau\mathbb{Z}" /> が虚数乗法をもつことと、<InlineMath math="\tau" /> が虚2次の無理数であることは同値である。このとき <InlineMath math="\mathrm{End}(\Lambda)" /> は虚2次体 <InlineMath math="\mathbb{Q}(\tau)" /> の整環（階数 <InlineMath math="2" /> の部分環）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in \mathrm{End}(\Lambda) \setminus \mathbb{Z}" /> をとる。<InlineMath math="\alpha = c\tau + d" />、<InlineMath math="\alpha\tau = a\tau + b" />（整数）と書ける。<InlineMath math="c = 0" /> なら <InlineMath math="\alpha" /> は整数となるので <InlineMath math="c \ne 0" /> である。代入すると <InlineMath math="c\tau^2 + (d - a)\tau - b = 0" /> で、<InlineMath math="\tau" /> は虚2次である。逆に <InlineMath math="A\tau^2 + B\tau + C = 0" /> なら、<InlineMath math="\alpha = A\tau" /> は <InlineMath math="\alpha\Lambda \subset \Lambda" /> を満たす。<InlineMath math="\mathrm{End}(\Lambda)" /> は <InlineMath math="\mathbb{Q}(\tau)" /> に含まれ、<InlineMath math="\mathbb{Z}" /> より大きい部分群なので階数は <InlineMath math="2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">別の虚2次無理数の例を見ます。</p>

            <ContentBox type="example" title={<span>Example 8.4-2 (<InlineMath math="\sqrt{-2}" /> 倍)</span>}>
                <p><InlineMath math="\tau = \sqrt{-2}" /> では <InlineMath math="\mathrm{End} = \mathbb{Z}[\sqrt{-2}]" /> である。<InlineMath math="\alpha = \sqrt{-2}" /> 倍の核は <InlineMath math="\Lambda/\alpha\Lambda" /> に対応し、位数は <InlineMath math="|\alpha|^2 = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">整数倍以外の自己準同型があると、格子は回転や拡大に対して特別な対称性をもちます。そのような格子は例外的で、<InlineMath math="\tau" /> が2次方程式を満たす場合に限られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="j" /> の値</h2>
            <p className="leading-relaxed"><InlineMath math="j" /> の値を調べる準備として、自己準同型環を指定した格子が、相似を除いて有限個しかないことを示します。</p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (整環をもつ格子の有限性)">
                <p>虚2次体の整環 <InlineMath math="R" /> に対し、<InlineMath math="\mathrm{End}(\Lambda) = R" /> となる格子 <InlineMath math="\Lambda" /> の相似類は有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>格子を <InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> とする。Theorem 8.1-1 より、<InlineMath math="\tau" /> は基本領域にあるとしてよい。<InlineMath math="\tau" /> は <InlineMath math="A\tau^2 + B\tau + C = 0" />（<InlineMath math="A > 0" />、<InlineMath math="A, B, C" /> は最大公約数が <InlineMath math="1" /> の整数）を満たす。整数 <InlineMath math="c, d" /> について <InlineMath math="c\tau + d" /> が <InlineMath math="\mathrm{End}" /> に属する条件は、<InlineMath math="(c\tau + d)\tau" /> が格子に属することである。これは <InlineMath math="A" /> が <InlineMath math="cB" /> と <InlineMath math="cC" /> を割ること、すなわち <InlineMath math="A" /> が <InlineMath math="c" /> を割ることと同値である。よって次が成り立つ。</p>
                <BlockMath math="\mathrm{End}(\Lambda) = \mathbb{Z} + \mathbb{Z}\,A\tau" />
                <p><InlineMath math="A\tau" /> は <InlineMath math="x^2 + Bx + AC = 0" /> の根なので、判別式 <InlineMath math="D = B^2 - 4AC < 0" /> は環 <InlineMath math="\mathrm{End}(\Lambda)" /> で決まる。<InlineMath math="\tau" /> が基本領域にあることは <InlineMath math="|B| \le A \le C" /> を意味するので、次を得る。</p>
                <BlockMath math="|D| = 4AC - B^2 \ge 3A^2" />
                <p>よって <InlineMath math="(A, B, C)" /> は有限通りである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">虚数乗法をもつ曲線の <InlineMath math="j" /> は、特別な代数的な数になります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (特異値の代数性)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> が虚数乗法をもつならば、<InlineMath math="j(\Lambda)" /> は代数的数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = \mathrm{End}(\Lambda)" /> とする。<InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{C}/\mathbb{Q})" /> を曲線の係数に施すと、<InlineMath math="j" /> は <InlineMath math="\sigma(j)" /> になる。自己準同型は有理式で書けるので、<InlineMath math="\sigma" /> で移した曲線の自己準同型環も <InlineMath math="R" /> に同型である。Lemma 8.4-1 より、そのような曲線の <InlineMath math="j" /> は有限個である。よって <InlineMath math="\sigma(j)" /> のとりうる値は有限個で、Lemma 5.5-1 より <InlineMath math="j" /> は代数的数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実際には、はるかに強い結果が成り立ちます。用語を準備します。虚2次体 <InlineMath math="F" /> の元で、最高次の係数が <InlineMath math="1" /> の整数係数多項式の根であるものを代数的整数といい、その全体を整数環 <InlineMath math="\mathcal{O}_F" /> といいます。<InlineMath math="\mathrm{End}(\Lambda) = \mathcal{O}_F" /> となる格子の相似類の個数を <InlineMath math="F" /> の類数といいます。Lemma 8.4-1 よりこれは有限で、代数的整数論で定義されるイデアル類の個数と一致します。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (虚数乗法の基本定理)">
                <p><InlineMath math="F" /> を虚2次体、<InlineMath math="\mathcal{O}_F" /> をその整数環とし、<InlineMath math="\mathrm{End}(\Lambda) = \mathcal{O}_F" /> とする。このとき <InlineMath math="j(\Lambda)" /> は代数的整数で、次数は <InlineMath math="F" /> の類数に等しく、<InlineMath math="F(j(\Lambda))" /> は <InlineMath math="F" /> のヒルベルト類体（最大不分岐アーベル拡大）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。整数性は、素数 <InlineMath math="p" /> 次の同種写像に対応するモジュラー多項式が整数係数で、最高次係数が <InlineMath math="\pm1" /> であることから従う。類体との一致は、<InlineMath math="F" /> の素イデアル <InlineMath math="\mathfrak{p}" /> のフロベニウス自己同型が、<InlineMath math="j(\mathfrak{a})" /> を <InlineMath math="j(\mathfrak{p}^{-1}\mathfrak{a})" /> に移すことを、標数 <InlineMath math="p" /> への還元で示す。類群がガロア群と同型になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに類数が <InlineMath math="1" /> のとき、<InlineMath math="j" /> の値は有理整数です。そのため、値は数値計算から確定できます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (類数1の特異値)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} j(i) &= 1728, & j(e^{2\pi i/3}) &= 0 \\ j(\sqrt{-2}) &= 20^3, & j\left(\tfrac{1 + \sqrt{-7}}{2}\right) &= -15^3 \end{aligned}" />
                <p>また <InlineMath math="\tau = (1 + \sqrt{-163})/2" /> では次が成り立つ。</p>
                <BlockMath math="j(\tau) = -640320^3" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の2つは Example 3.5-2 で示した。残りの <InlineMath math="\tau" /> では <InlineMath math="\mathrm{End}" /> が虚2次体の整数環で、判別式は順に <InlineMath math="-8, -7, -163" /> である。Lemma 8.4-1 の証明の条件を満たす <InlineMath math="(A, B, C)" /> を数えると、境界上の点の同一視を除いてそれぞれ1組だけなので、類数は <InlineMath math="1" /> である。Theorem 8.4-3 より <InlineMath math="j(\tau)" /> は有理整数となる。したがって、Corollary 8.2-1 の展開を誤差が <InlineMath math="1/2" /> より小さくなる精度まで計算し、最も近い整数をとれば値が定まる。その計算の結果が上の値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後の値は、驚くべき数値現象を説明します。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (ほとんど整数)">
                <p><InlineMath math="e^{\pi\sqrt{163}}" /> と整数 <InlineMath math="640320^3 + 744" /> の差は、<InlineMath math="10^{-11}" /> より小さい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau = (1 + \sqrt{-163})/2" /> では <InlineMath math="Q = -e^{-\pi\sqrt{163}}" /> である。Proposition 8.4-1 と Corollary 8.2-1 より</p>
                <BlockMath math="-640320^3 = -e^{\pi\sqrt{163}} + 744 + 196884\,Q + \cdots" />
                <p>となる。<InlineMath math="|Q| \approx 3.8\times10^{-18}" /> より、誤差は <InlineMath math="196884|Q| \approx 7.5\times10^{-13}" /> の程度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解析的な級数で定義された値が、代数的整数になるという現象は、初めて見ると不思議です。格子の対称性が、値の代数的な性質を強く制限しているのです。</p>
            <p className="leading-relaxed">虚数乗法は、解析と代数と整数論が出会う場所です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="クロネッカーの青春の夢">
                <p>有理数体のアーベル拡大は、指数関数の値 <InlineMath math="e^{2\pi i/n}" /> で生成できます。クロネッカーは、虚2次体では <InlineMath math="j" /> の値と楕円関数の等分値が同じ役割を果たすことを夢見ました。虚数乗法論はこれを実現した理論です。他の数体で同じことを行う方法は、ヒルベルトの第12問題として今も研究されています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\alpha\Lambda \subset \Lambda" /> となる非整数があるとき、虚数乗法をもつという（Definition 8.4-1）。</li>
                    <li>これは <InlineMath math="\tau" /> が虚2次であることと同値である（Theorem 8.4-1）。</li>
                    <li>そのとき <InlineMath math="j" /> は代数的数で、類体を生成する（Theorem 8.4-2、Theorem 8.4-3）。</li>
                    <li>類数 <InlineMath math="1" /> の値は整数で、<InlineMath math="e^{\pi\sqrt{163}}" /> が整数に近いことを説明する（Proposition 8.4-1、Corollary 8.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
