import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4161 } from '../figures/Figures';

export default function ChineseRemainderStructure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数論の基礎では、合同式の計算、オイラー関数、素数を法とする原始根、平方剰余の相互法則などを学びます。このコースでは、それらを出発点にして、より深い構造と解析的な手法へ進みます。最初の章の主題は、法を素数の冪に分けて考えることです。一般の法についての問題は、素数の冪を法とする問題に帰着でき、そこでは乗法群の形を完全に決定できます。</p>

            <p className="leading-relaxed">この節では、帰着の道具である中国剰余定理を、環の言葉で述べ直します。連立合同式の解の存在という主張が、環の分解という構造の主張になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中国剰余定理の環論的な形</h2>

            <p className="leading-relaxed">法 <InlineMath math="m" /> の剰余類は、<InlineMath math="m" /> を互いに素な因数に分けると、それぞれの因数での剰余の組で表せます。この対応は、足し算と掛け算の両方を保ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (中国剰余定理の環同型)">
                <p><InlineMath math="m_1, \ldots, m_k" /> を2つずつ互いに素な正の整数とし、<InlineMath math="m = m_1 \cdots m_k" /> とする。次の対応は環同型である。</p>
                <BlockMath math="\mathbb{Z}/m\mathbb{Z} \to \mathbb{Z}/m_1\mathbb{Z} \times \cdots \times \mathbb{Z}/m_k\mathbb{Z}" />
                <p className="mt-2">ただし <InlineMath math="a \bmod m" /> に <InlineMath math="(a \bmod m_1, \ldots, a \bmod m_k)" /> を対応させる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m_i" /> は <InlineMath math="m" /> の約数だから、この対応は well-defined な環準同型である。<InlineMath math="a" /> の像が <InlineMath math="0" /> ならば、<InlineMath math="a" /> はすべての <InlineMath math="m_i" /> の倍数であり、<InlineMath math="m_i" /> は互いに素だから <InlineMath math="m" /> の倍数である。よって単射である。両辺の元の個数はともに <InlineMath math="m" /> だから、全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">全射であることは、連立合同式に解があることを述べています。これは 2-7 整数論I の Theorem 4.4-2 の内容です。小さな例で対応を書き下します。</p>

            <ContentBox type="example" title="Example 1.1-1 (法15の分解)">
                <p><InlineMath math="m = 15 = 3 \cdot 5" /> では、<InlineMath math="7" /> は組 <InlineMath math="(1, 2)" /> に、<InlineMath math="11" /> は組 <InlineMath math="(2, 1)" /> に対応する。積 <InlineMath math="7 \cdot 11 = 77 \equiv 2" /> の組は <InlineMath math="(2, 2)" /> で、成分ごとの積 <InlineMath math="(1 \cdot 2, 2 \cdot 1)" /> に一致する。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>法 <InlineMath math="15" /> の剰余類を、法 <InlineMath math="3" /> の剰余と法 <InlineMath math="5" /> の剰余の組として格子に並べた図。各マスにはちょうど1つの剰余類が入る。</>}>
                <Fig4161 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法群の分解と合同式の解の個数</h2>

            <p className="leading-relaxed">環の同型は、単元の群の同型を与えます。環の直積の単元は、各成分がすべて単元である組です。</p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (乗法群の直積分解)">
                <p>Theorem 1.1-1 の仮定のもとで、次の群の同型がある。</p>
                <BlockMath math="(\mathbb{Z}/m\mathbb{Z})^{\times} \cong \prod_{i=1}^{k} (\mathbb{Z}/m_i\mathbb{Z})^{\times}" />
                <p className="mt-2">特に <InlineMath math="\phi(m) = \phi(m_1) \cdots \phi(m_k)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直積環で <InlineMath math="(a_1, \ldots, a_k)" /> が単元であることは、各 <InlineMath math="a_i" /> が単元であることと同値である。Theorem 1.1-1 の同型は単元を単元に移すので、同型が得られる。位数を比べれば <InlineMath math="\phi" /> の等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">オイラー関数の乗法性は、群の分解から直ちに従うことが分かりました。素因数分解 <InlineMath math="m = p_1^{e_1} \cdots p_k^{e_k}" /> に適用すれば、<InlineMath math="(\mathbb{Z}/m\mathbb{Z})^{\times}" /> の構造は、素数の冪を法とする群の構造に帰着します。</p>

            <ContentBox type="example" title="Example 1.1-2 (法15の乗法群)">
                <p><InlineMath math="(\mathbb{Z}/15\mathbb{Z})^{\times}" /> は <InlineMath math="(\mathbb{Z}/3\mathbb{Z})^{\times} \times (\mathbb{Z}/5\mathbb{Z})^{\times}" /> に同型で、位数は <InlineMath math="2 \cdot 4 = 8" /> である。各成分は巡回群だが、位数が互いに素でないので、直積は巡回群でない。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ分解は、多項式の合同式にも使えます。解の個数が、法の因数ごとの個数の積になります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (合同式の解の個数)">
                <p><InlineMath math="f(x)" /> を整数係数の多項式とし、<InlineMath math="N(m)" /> を <InlineMath math="f(x) \equiv 0 \pmod{m}" /> の解の剰余類の個数とする。<InlineMath math="m_1, \ldots, m_k" /> が2つずつ互いに素で <InlineMath math="m = m_1 \cdots m_k" /> ならば、次が成り立つ。</p>
                <BlockMath math="N(m) = N(m_1) \, N(m_2) \cdots N(m_k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.1-1 の同型は和と積を保つので、<InlineMath math="f(a)" /> の像は、成分ごとの値 <InlineMath math="f(a_i)" /> の組である。よって <InlineMath math="f(a) \equiv 0 \pmod m" /> は、すべての <InlineMath math="i" /> で <InlineMath math="f(a_i) \equiv 0 \pmod{m_i}" /> であることと同値である。解の組の個数は各成分の個数の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題により、解の個数を数える問題は素数の冪に帰着します。具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-3 (法105の平方根)">
                <p><InlineMath math="x^2 \equiv 1" /> の解は、法 <InlineMath math="3, 5, 7" /> でそれぞれ <InlineMath math="\pm 1" /> の2個である。よって <InlineMath math="105 = 3 \cdot 5 \cdot 7" /> を法とする解は <InlineMath math="2^3 = 8" /> 個ある。例えば組 <InlineMath math="(1, -1, 1)" /> に対応する解は <InlineMath math="64" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">素数を法とする場合と違い、合成数を法とすると、2次の合同式が3個以上の解をもちます。この現象は、後で素数判定や素因数分解に利用します。</p>

            <ContentBox type="remark" title="中国の算術書">
                <p>この定理の名は、古代中国の算術書『孫子算経』に、3で割ると2余り、5で割ると3余り、7で割ると2余る数を求める問題があることに由来します。答えは23です。暦の計算などでも、周期の異なる現象を合わせる問題として古くから現れました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の分解は、このコース全体で何度も使います。合成数を法とする問題に出会ったら、まず素数の冪に分けて考え、結果を組み合わせます。そのために、次の節では、素数の冪を法とする乗法群の形を調べます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>互いに素な法の積の剰余環は、直積環に同型である。</li>
                    <li>乗法群も直積に分解し、オイラー関数は乗法的である。</li>
                    <li>合同式の解の個数は、法の互いに素な分解について乗法的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
